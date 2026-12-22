import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { stripHtml } from "@/lib/sanitize";
import { isLocale, defaultLocale } from "@/i18n/config";

type EntityType = "page" | "category";

function parseEntityType(value: string | null | undefined): EntityType | null {
  if (value === "page" || value === "category") return value;
  return null;
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const entityType = parseEntityType(searchParams.get("entityType"));
    const entityId = searchParams.get("entityId")?.trim() || "";
    const locale = searchParams.get("locale")?.trim() || "es";

    if (!entityType || !entityId || !isLocale(locale) || locale === defaultLocale) {
      return NextResponse.json({ error: "Invalid parameters" }, { status: 400 });
    }

    if (entityType === "page") {
      const translation = await prisma.coloringPageTranslation.findUnique({
        where: { pageId_locale: { pageId: entityId, locale } },
      });
      return NextResponse.json({ translation });
    }

    const translation = await prisma.categoryTranslation.findUnique({
      where: { categoryId_locale: { categoryId: entityId, locale } },
    });
    return NextResponse.json({ translation });
  } catch (error) {
    console.error("Error fetching translation:", error);
    return NextResponse.json({ error: "Failed to fetch translation" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const entityType = parseEntityType(body?.entityType);
    const entityId = typeof body?.entityId === "string" ? body.entityId.trim() : "";
    const locale = typeof body?.locale === "string" ? body.locale.trim() : "es";
    const title = typeof body?.title === "string" ? stripHtml(body.title).trim().substring(0, 150) : "";
    const description =
      typeof body?.description === "string" && body.description.trim()
        ? stripHtml(body.description).trim().substring(0, 1000)
        : null;
    const imageAlt =
      typeof body?.imageAlt === "string" && body.imageAlt.trim()
        ? stripHtml(body.imageAlt).trim().substring(0, 250)
        : null;

    if (!entityType || !entityId || !isLocale(locale) || locale === defaultLocale) {
      return NextResponse.json({ error: "Invalid parameters" }, { status: 400 });
    }

    if (!title) {
      return NextResponse.json({ error: "Translated title is required" }, { status: 400 });
    }

    if (entityType === "page") {
      const exists = await prisma.coloringPage.findUnique({ where: { id: entityId }, select: { id: true } });
      if (!exists) {
        return NextResponse.json({ error: "Coloring page not found" }, { status: 404 });
      }
      const translation = await prisma.coloringPageTranslation.upsert({
        where: { pageId_locale: { pageId: entityId, locale } },
        create: { pageId: entityId, locale, title, description, imageAlt },
        update: { title, description, imageAlt },
      });
      return NextResponse.json({ translation });
    }

    const exists = await prisma.category.findUnique({ where: { id: entityId }, select: { id: true } });
    if (!exists) {
      return NextResponse.json({ error: "Category not found" }, { status: 404 });
    }
    const translation = await prisma.categoryTranslation.upsert({
      where: { categoryId_locale: { categoryId: entityId, locale } },
      create: { categoryId: entityId, locale, title, description, imageAlt },
      update: { title, description, imageAlt },
    });
    return NextResponse.json({ translation });
  } catch (error) {
    console.error("Error saving translation:", error);
    return NextResponse.json({ error: "Failed to save translation" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const entityType = parseEntityType(searchParams.get("entityType"));
    const entityId = searchParams.get("entityId")?.trim() || "";
    const locale = searchParams.get("locale")?.trim() || "es";

    if (!entityType || !entityId || !isLocale(locale) || locale === defaultLocale) {
      return NextResponse.json({ error: "Invalid parameters" }, { status: 400 });
    }

    if (entityType === "page") {
      await prisma.coloringPageTranslation.deleteMany({
        where: { pageId: entityId, locale },
      });
    } else {
      await prisma.categoryTranslation.deleteMany({
        where: { categoryId: entityId, locale },
      });
    }

    return NextResponse.json({ deleted: true });
  } catch (error) {
    console.error("Error deleting translation:", error);
    return NextResponse.json({ error: "Failed to delete translation" }, { status: 500 });
  }
}
