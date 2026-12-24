'use client';

import { useState, useEffect } from "react";
import { nonDefaultLocales } from "@/i18n/config";

interface TranslationEditorProps {
  isOpen: boolean;
  onClose: () => void;
  token: string;
  entityType: "page" | "category";
  entityId: string;
  locale?: string;
  originalTitle: string;
  originalDescription?: string | null;
  originalImageAlt?: string | null;
  onSaved?: (message: string) => void;
}

export default function TranslationEditor({
  isOpen,
  onClose,
  token,
  entityType,
  entityId,
  locale = "es",
  originalTitle,
  originalDescription,
  originalImageAlt,
  onSaved,
}: TranslationEditorProps) {
  const [activeLocale, setActiveLocale] = useState(locale);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageAlt, setImageAlt] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [exists, setExists] = useState(false);

  useEffect(() => {
    setActiveLocale(locale);
  }, [locale, isOpen]);

  useEffect(() => {
    if (!isOpen || !entityId) return;

    let cancelled = false;
    setLoading(true);
    setError("");
    setTitle("");
    setDescription("");
    setImageAlt("");
    setExists(false);

    fetch(
      `/api/admin/translations?entityType=${entityType}&entityId=${encodeURIComponent(entityId)}&locale=${activeLocale}`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    )
      .then((res) => res.json())
      .then((data) => {
        if (cancelled) return;
        const tr = data?.translation;
        if (tr) {
          setTitle(tr.title || "");
          setDescription(tr.description || "");
          setImageAlt(tr.imageAlt || "");
          setExists(true);
        }
      })
      .catch(() => {
        if (!cancelled) setError("Failed to load existing translation.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen, entityType, entityId, activeLocale, token]);

  if (!isOpen) return null;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError(`${activeLocale.toUpperCase()} title is required.`);
      return;
    }

    setSaving(true);
    setError("");
    try {
      const res = await fetch("/api/admin/translations", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          entityType,
          entityId,
          locale: activeLocale,
          title: title.trim(),
          description: description.trim(),
          imageAlt: imageAlt.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Failed to save translation.");
      }
      setExists(true);
      onSaved?.(`Saved ${activeLocale.toUpperCase()} translation for "${originalTitle}"`);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save translation.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setSaving(true);
    setError("");
    try {
      const res = await fetch(
        `/api/admin/translations?entityType=${entityType}&entityId=${encodeURIComponent(entityId)}&locale=${activeLocale}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (!res.ok) throw new Error("Failed to delete translation.");
      setExists(false);
      setTitle("");
      setDescription("");
      setImageAlt("");
      onSaved?.(`Deleted ${activeLocale.toUpperCase()} translation for "${originalTitle}"`);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete translation.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[1200] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="w-full max-w-2xl rounded-3xl bg-white dark:bg-gray-900 border border-black/10 dark:border-white/10 shadow-2xl p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-lg font-black text-gray-900 dark:text-white">
              Translation ({activeLocale.toUpperCase()})
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
              Original: {originalTitle}
            </p>
            <div className="flex items-center gap-1.5 mt-3">
              {nonDefaultLocales.map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => setActiveLocale(loc)}
                  className={`px-3 py-1 rounded-lg text-xs font-black uppercase cursor-pointer transition-colors ${
                    activeLocale === loc
                      ? "bg-purple-600 text-white"
                      : "bg-gray-100 dark:bg-white/5 text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-white/10"
                  }`}
                >
                  {loc}
                </button>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-gray-400 hover:text-gray-700 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10 cursor-pointer"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        {loading ? (
          <div className="py-12 text-center text-sm text-gray-500">Loading translation...</div>
        ) : (
          <form onSubmit={handleSave} className="space-y-4">
            {error && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-semibold">
                {error}
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-gray-600 dark:text-gray-300 mb-1">
                Title ({activeLocale.toUpperCase()}) *
              </label>
              <p className="text-[11px] text-gray-400 mb-1.5">EN: {originalTitle}</p>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-gray-950 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-purple-500"
                placeholder={`Title in ${activeLocale.toUpperCase()}...`}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-600 dark:text-gray-300 mb-1">
                Description ({activeLocale.toUpperCase()})
              </label>
              {originalDescription && (
                <p className="text-[11px] text-gray-400 mb-1.5 line-clamp-2">
                  EN: {originalDescription}
                </p>
              )}
              <textarea
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-gray-950 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-purple-500"
                placeholder={`Description in ${activeLocale.toUpperCase()}...`}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-600 dark:text-gray-300 mb-1">
                Image Alt ({activeLocale.toUpperCase()})
              </label>
              {originalImageAlt && (
                <p className="text-[11px] text-gray-400 mb-1.5">EN: {originalImageAlt}</p>
              )}
              <input
                type="text"
                value={imageAlt}
                onChange={(e) => setImageAlt(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-gray-950 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-purple-500"
                placeholder={`Image alt in ${activeLocale.toUpperCase()}...`}
              />
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-white/10">
              <div>
                {exists && (
                  <button
                    type="button"
                    disabled={saving}
                    onClick={handleDelete}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-red-500 hover:bg-red-500/10 cursor-pointer disabled:opacity-50"
                  >
                    Delete {activeLocale.toUpperCase()}
                  </button>
                )}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-gray-500 hover:bg-gray-100 dark:hover:bg-white/10 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-purple-600 hover:bg-purple-700 text-white cursor-pointer disabled:opacity-50"
                >
                  {saving ? "Saving..." : "Save Translation"}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
