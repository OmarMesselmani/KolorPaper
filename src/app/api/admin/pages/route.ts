import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { stripHtml, sanitizeSlug } from "@/lib/sanitize";
import { getTranslationSettings, translateToLocales, getTargetLocales, type TranslatableFields } from "@/lib/translate";
import type { Locale } from "@/i18n/config";

export async function POST(req: NextRequest) {
  try {
    const { 
      title, slug, imageUrl, imageAlt, thumbnailUrl, pdfUrl, 
      categorySlug, subCategorySlug, description, difficulty, ageGroup, style, tags, published 
    } = await req.json();

    if (!title || !slug || !imageUrl || !thumbnailUrl || !categorySlug) {
      return NextResponse.json({ error: "Title, slug, imageUrl, thumbnailUrl, and categorySlug are required" }, { status: 400 });
    }

    const cleanTitle = stripHtml(title).substring(0, 100);
    const cleanSlug = sanitizeSlug(slug).substring(0, 100);
    const cleanImageUrl = stripHtml(imageUrl).substring(0, 2048);
    const cleanImageAlt = imageAlt ? stripHtml(imageAlt).substring(0, 200) : null;
    const cleanThumbnailUrl = stripHtml(thumbnailUrl).substring(0, 2048);
    const cleanPdfUrl = pdfUrl ? stripHtml(pdfUrl).substring(0, 2048) : null;
    const cleanCategorySlug = sanitizeSlug(categorySlug).substring(0, 100);
    const cleanSubCategorySlug = subCategorySlug ? sanitizeSlug(subCategorySlug).substring(0, 100) : null;
    const cleanDescription = description ? stripHtml(description).substring(0, 1000) : null;
    const cleanDifficulty = difficulty ? stripHtml(difficulty).substring(0, 50) : null;
    const cleanAgeGroup = ageGroup ? stripHtml(ageGroup).substring(0, 50) : null;
    const cleanStyle = style ? stripHtml(style).substring(0, 50) : "Cartoon";
    const cleanTags = Array.isArray(tags) ? tags.map((t: string) => stripHtml(t).substring(0, 50)) : [];
    const stringifiedTags = JSON.stringify(cleanTags);

    if (!cleanTitle || !cleanSlug || !cleanImageUrl || !cleanThumbnailUrl || !cleanCategorySlug) {
      return NextResponse.json({ error: "Invalid inputs after sanitization" }, { status: 400 });
    }

    const existing = await prisma.coloringPage.findUnique({ where: { slug: cleanSlug } });
    if (existing) {
      return NextResponse.json({ error: "Page slug must be unique" }, { status: 400 });
    }

    const category = await prisma.category.findUnique({ where: { slug: cleanCategorySlug } });
    if (!category) {
      return NextResponse.json({ error: `Category '${cleanCategorySlug}' does not exist` }, { status: 400 });
    }

    if (cleanSubCategorySlug) {
      const subCategory = await prisma.category.findUnique({ where: { slug: cleanSubCategorySlug } });
      if (!subCategory) {
        return NextResponse.json({ error: `Subcategory '${cleanSubCategorySlug}' does not exist` }, { status: 400 });
      }
    }

    // Auto-translate title, description, and imageAlt into ALL active non-default locales
    // BEFORE saving the page. Slug and tags are intentionally kept in English.
    let translations: Array<{ locale: Locale } & TranslatableFields> = [];
    const targetLocales = getTargetLocales();
    const { apiKey, autoTranslateEnabled } = await getTranslationSettings();
    if (autoTranslateEnabled && targetLocales.length > 0) {
      if (!apiKey) {
        return NextResponse.json(
          { error: "Auto-translation is enabled, but no Gemini API key is saved in Admin Settings." },
          { status: 400 }
        );
      }
      try {
        translations = await translateToLocales(
          {
            title: cleanTitle,
            description: cleanDescription,
            imageAlt: cleanImageAlt,
          },
          apiKey,
          targetLocales
        );
      } catch (trError) {
        const message = trError instanceof Error ? trError.message : "Translation failed";
        return NextResponse.json(
          { error: `Auto-translation failed; page was NOT published. (${message})` },
          { status: 502 }
        );
      }
    }

    const page = await prisma.coloringPage.create({
      data: {
        title: cleanTitle,
        slug: cleanSlug,
        imageUrl: cleanImageUrl,
        imageAlt: cleanImageAlt,
        thumbnailUrl: cleanThumbnailUrl,
        pdfUrl: cleanPdfUrl || null,
        categorySlug: cleanCategorySlug,
        subCategorySlug: cleanSubCategorySlug || null,
        description: cleanDescription,
        difficulty: cleanDifficulty,
        ageGroup: cleanAgeGroup,
        style: cleanStyle,
        tags: stringifiedTags,
        published: published !== undefined ? published : true,
        ...(translations.length > 0
          ? {
              translations: {
                create: translations.map((tr) => ({
                  locale: tr.locale,
                  title: stripHtml(tr.title).substring(0, 150),
                  description: tr.description
                    ? stripHtml(tr.description).substring(0, 1000)
                    : null,
                  imageAlt: tr.imageAlt
                    ? stripHtml(tr.imageAlt).substring(0, 250)
                    : null,
                })),
              },
            }
          : {}),
      }
    });

    return NextResponse.json(
      { ...page, translatedLocales: translations.map((t) => t.locale) },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating page:", error);
    return NextResponse.json({ error: "Failed to create page" }, { status: 500 });
  }
}
