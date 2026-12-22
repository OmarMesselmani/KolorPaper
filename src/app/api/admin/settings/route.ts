import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { GEMINI_KEY_SETTING, AUTO_TRANSLATE_ES_SETTING } from "@/lib/translate";

function maskKey(key: string): string {
  if (!key) return "";
  if (key.length <= 8) return "••••••••";
  return `${key.slice(0, 4)}••••••••${key.slice(-4)}`;
}

export async function GET() {
  try {
    const rows: Array<{ key: string; value: string }> = await prisma.siteSetting.findMany({
      where: { key: { in: [GEMINI_KEY_SETTING, AUTO_TRANSLATE_ES_SETTING] } },
    });
    const map = new Map<string, string>(rows.map((r) => [r.key, r.value]));
    const key = map.get(GEMINI_KEY_SETTING)?.trim() || "";
    const autoFlag = map.get(AUTO_TRANSLATE_ES_SETTING);

    return NextResponse.json({
      hasGeminiKey: Boolean(key),
      maskedKey: key ? maskKey(key) : null,
      autoTranslateEs: autoFlag !== undefined ? autoFlag === "true" : Boolean(key),
    });
  } catch (error) {
    console.error("Failed to fetch admin settings:", error);
    return NextResponse.json({ error: "Failed to load settings" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();

    if (typeof body?.geminiApiKey === "string") {
      const trimmed = body.geminiApiKey.trim();
      if (trimmed) {
        await prisma.siteSetting.upsert({
          where: { key: GEMINI_KEY_SETTING },
          create: { key: GEMINI_KEY_SETTING, value: trimmed },
          update: { value: trimmed },
        });
      }
    }

    if (typeof body?.autoTranslateEs === "boolean") {
      await prisma.siteSetting.upsert({
        where: { key: AUTO_TRANSLATE_ES_SETTING },
        create: { key: AUTO_TRANSLATE_ES_SETTING, value: String(body.autoTranslateEs) },
        update: { value: String(body.autoTranslateEs) },
      });
    }

    const rows: Array<{ key: string; value: string }> = await prisma.siteSetting.findMany({
      where: { key: { in: [GEMINI_KEY_SETTING, AUTO_TRANSLATE_ES_SETTING] } },
    });
    const map = new Map<string, string>(rows.map((r) => [r.key, r.value]));
    const key = map.get(GEMINI_KEY_SETTING)?.trim() || "";
    const autoFlag = map.get(AUTO_TRANSLATE_ES_SETTING);

    return NextResponse.json({
      hasGeminiKey: Boolean(key),
      maskedKey: key ? maskKey(key) : null,
      autoTranslateEs: autoFlag !== undefined ? autoFlag === "true" : Boolean(key),
    });
  } catch (error) {
    console.error("Failed to save admin settings:", error);
    return NextResponse.json({ error: "Failed to save settings" }, { status: 500 });
  }
}

export async function DELETE() {
  try {
    await prisma.siteSetting.deleteMany({
      where: { key: GEMINI_KEY_SETTING },
    });
    await prisma.siteSetting.upsert({
      where: { key: AUTO_TRANSLATE_ES_SETTING },
      create: { key: AUTO_TRANSLATE_ES_SETTING, value: "false" },
      update: { value: "false" },
    });
    return NextResponse.json({ hasGeminiKey: false, maskedKey: null, autoTranslateEs: false });
  } catch (error) {
    console.error("Failed to remove Gemini API key:", error);
    return NextResponse.json({ error: "Failed to remove API key" }, { status: 500 });
  }
}
