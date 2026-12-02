import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { verifyAdminSession } from "@/lib/auth";
import { isKnownScraperCloudIp, isKnownBotUserAgent } from "@/lib/botDetection";

export async function GET(req: NextRequest) {
  try {
    const session = await verifyAdminSession(req);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const url = new URL(req.url);
    const limit = parseInt(url.searchParams.get("limit") || "100", 10);
    
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 30); // Last 30 days
    
    const pageViews = await prisma.pageView.findMany({
      where: {
        createdAt: { gte: startDate },
        ip: { not: null }
      },
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        ip: true,
        action: true,
        userAgent: true,
        country: true,
        asn: true,
        isHosting: true,
        cfBotScore: true,
        classification: true,
        createdAt: true
      }
    });

    // We will group visitors into "Traffic Clusters" based on Country, ASN, and User-Agent
    const clustersMap = new Map<string, {
      id: string; // cluster ID
      country: string;
      asn: string;
      userAgent: string;
      ipStats: Map<string, { views: number; downloads: number; likes: number }>;
      views: number;
      downloads: number;
      likes: number;
      lastActive: Date;
      isHosting: boolean;
      cfBotScore: number | null;
      classification: string;
    }>();

    // Build a lookup from (date + anonymized IP prefix + userAgent) -> real visitor metadata
    // so legacy `like` rows (previously saved with .0 IP and missing country/asn/classification)
    // merge cleanly into their real visitor cluster instead of showing up as separate "Unknown" rows.
    const toIpPrefix = (ip: string): string => {
      if (ip.includes(':')) {
        const parts = ip.split(':');
        return parts.slice(0, Math.max(parts.length - 2, 2)).join(':') + ':0:0';
      }
      const parts = ip.split('.');
      return parts.length === 4 ? parts.slice(0, 3).join('.') + '.0' : ip;
    };

    const legacyLikeMatchMap = new Map<string, {
      ip: string;
      country: string;
      asn: string;
      classification: string;
      isHosting: boolean;
      cfBotScore: number | null;
    }>();

    for (const pv of pageViews) {
      if (!pv.ip || pv.action === 'like') continue;
      const dateStr = pv.createdAt.toISOString().split('T')[0];
      const matchKey = `${dateStr}|${toIpPrefix(pv.ip)}|${pv.userAgent || 'Unknown'}`;
      if (!legacyLikeMatchMap.has(matchKey)) {
        legacyLikeMatchMap.set(matchKey, {
          ip: pv.ip,
          country: pv.country || 'Unknown',
          asn: pv.asn || 'Unknown',
          classification: pv.classification || 'UNKNOWN',
          isHosting: pv.isHosting,
          cfBotScore: pv.cfBotScore ?? null,
        });
      }
    }

    let clusterCounter = 1;

    for (const pv of pageViews) {
      if (!pv.ip) continue;

      const dateStr = pv.createdAt.toISOString().split('T')[0];
      const userAgent = pv.userAgent || 'Unknown';

      let effectiveIp = pv.ip;
      let country = pv.country || 'Unknown';
      let asn = pv.asn || 'Unknown';
      let rawClassification = pv.classification || 'UNKNOWN';
      let effectiveIsHosting = pv.isHosting;
      let effectiveCfBotScore = pv.cfBotScore ?? null;

      // Merge legacy anonymized like rows into their matching real visitor cluster
      if (pv.action === 'like' && country === 'Unknown' && asn === 'Unknown') {
        const matchKey = `${dateStr}|${toIpPrefix(pv.ip)}|${userAgent}`;
        const matched = legacyLikeMatchMap.get(matchKey);
        if (matched) {
          effectiveIp = matched.ip;
          country = matched.country;
          asn = matched.asn;
          rawClassification = matched.classification;
          effectiveIsHosting = matched.isHosting;
          effectiveCfBotScore = matched.cfBotScore;
        }
      }

      // Re-flag known scraper cloud IPs or known bot user agents (e.g. Lightpanda) that were recorded with false-positive "LIKELY HUMAN"
      const scraperCloud = isKnownScraperCloudIp(effectiveIp);
      const isKnownBot = scraperCloud || isKnownBotUserAgent(pv.userAgent);
      const classification = isKnownBot && (!rawClassification || rawClassification === 'LIKELY HUMAN' || rawClassification === 'UNKNOWN')
        ? 'LIKELY BOT'
        : rawClassification;
      
      const clusterKey = `${dateStr}-${country}-${asn}-${classification}`; // Grouping by Date, Country, ASN, and Classification
      
      if (!clustersMap.has(clusterKey)) {
        clustersMap.set(clusterKey, {
          id: `Cluster #${clusterCounter++}`,
          country,
          asn,
          userAgent: userAgent,
          ipStats: new Map(),
          views: 0,
          downloads: 0,
          likes: 0,
          lastActive: pv.createdAt,
          isHosting: effectiveIsHosting || scraperCloud,
          cfBotScore: effectiveCfBotScore,
          classification
        });
      }
      
      const cluster = clustersMap.get(clusterKey)!;
      
      if (!cluster.ipStats.has(effectiveIp)) {
        cluster.ipStats.set(effectiveIp, { views: 0, downloads: 0, likes: 0 });
      }
      const ipStat = cluster.ipStats.get(effectiveIp)!;
      
      if (pv.action === 'view') {
        cluster.views++;
        ipStat.views++;
      }
      else if (pv.action === 'download') {
        cluster.downloads++;
        ipStat.downloads++;
      }
      else if (pv.action === 'like') {
        cluster.likes++;
        ipStat.likes++;
      }
      
      // Keep track of the most recent activity
      if (pv.createdAt > cluster.lastActive) {
        cluster.lastActive = pv.createdAt;
      }
    }

    const clusters = Array.from(clustersMap.values()).map(cluster => ({
      ...cluster,
      uniqueIpsCount: cluster.ipStats.size,
      ipStats: Array.from(cluster.ipStats.entries()).map(([ip, stats]) => ({
        ip,
        ...stats
      }))
    }));

    // Sort by last active desc
    clusters.sort((a, b) => b.lastActive.getTime() - a.lastActive.getTime());

    return NextResponse.json({
      visitors: clusters.slice(0, limit)
    });
  } catch (error) {
    console.error("Error fetching visitors:", error);
    return NextResponse.json({ error: "Failed to fetch visitors" }, { status: 500 });
  }
}
