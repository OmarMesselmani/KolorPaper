'use client';

import { useState, useEffect } from "react";
import { getErrorMessage } from "@/lib/error";
import { nonDefaultLocales } from "@/i18n/config";

const activeLocaleBadges = nonDefaultLocales.map((l) => l.toUpperCase()).join(", ");

interface AdminSettingsProps {
  token: string;
}

export default function AdminSettings({ token }: AdminSettingsProps) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Auto-translation (Gemini API) state
  const [geminiApiKey, setGeminiApiKey] = useState("");
  const [hasGeminiKey, setHasGeminiKey] = useState(false);
  const [maskedKey, setMaskedKey] = useState<string | null>(null);
  const [autoTranslateEs, setAutoTranslateEs] = useState(false);
  const [savingApi, setSavingApi] = useState(false);
  const [apiError, setApiError] = useState("");
  const [apiSuccess, setApiSuccess] = useState("");

  useEffect(() => {
    fetch("/api/admin/settings", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data && typeof data.hasGeminiKey === "boolean") {
          setHasGeminiKey(data.hasGeminiKey);
          setMaskedKey(data.maskedKey || null);
          setAutoTranslateEs(Boolean(data.autoTranslateEs));
        }
      })
      .catch(() => {});
  }, [token]);

  const handleSaveApiSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError("");
    setApiSuccess("");
    setSavingApi(true);
    try {
      const payload: { geminiApiKey?: string; autoTranslateEs: boolean } = {
        autoTranslateEs,
      };
      if (geminiApiKey.trim()) {
        payload.geminiApiKey = geminiApiKey.trim();
      }
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save settings");
      setHasGeminiKey(Boolean(data.hasGeminiKey));
      setMaskedKey(data.maskedKey || null);
      setAutoTranslateEs(Boolean(data.autoTranslateEs));
      setGeminiApiKey("");
      setApiSuccess("Auto-translation settings saved successfully.");
    } catch (err) {
      setApiError(getErrorMessage(err, "Failed to save API settings."));
    } finally {
      setSavingApi(false);
    }
  };

  const handleRemoveApiKey = async () => {
    setApiError("");
    setApiSuccess("");
    setSavingApi(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to remove API key");
      setHasGeminiKey(false);
      setMaskedKey(null);
      setAutoTranslateEs(false);
      setApiSuccess("Gemini API key removed.");
    } catch (err) {
      setApiError(getErrorMessage(err, "Failed to remove API key."));
    } finally {
      setSavingApi(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (newPassword !== confirmPassword) {
      setError("New passwords do not match.");
      return;
    }

    if (newPassword.length < 6) {
      setError("New password must be at least 6 characters.");
      return;
    }

    try {
      setLoading(true);
      const res = await fetch("/api/admin/change-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ currentPassword, newPassword }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to change password");
      }

      setSuccess("Password updated successfully.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(getErrorMessage(err, "An error occurred."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-[#0F0728] dark:text-white">Admin Settings</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 font-semibold mt-1">
            Manage your account preferences, security, and auto-translation.
          </p>
        </div>
      </div>

      {/* Auto-Translation (Gemini API) Card */}
      <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-white/5 rounded-3xl p-6 md:p-8 shadow-sm max-w-2xl">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <h3 className="text-lg font-black text-[#0F0728] dark:text-white">
              Auto-Translation (Gemini API)
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Automatically translates new coloring pages (title, description, image alt) into all active languages ({activeLocaleBadges}) in a single Gemini call before publishing. Slug and tags stay in English.
            </p>
          </div>
          {hasGeminiKey && (
            <span className="shrink-0 px-2.5 py-1 rounded-full text-[11px] font-bold bg-green-100 dark:bg-green-950/40 text-green-700 dark:text-green-400">
              Active
            </span>
          )}
        </div>

        {apiError && (
          <div className="mb-5 p-4 bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 rounded-2xl text-sm font-semibold border border-red-100 dark:border-red-900/30">
            {apiError}
          </div>
        )}

        {apiSuccess && (
          <div className="mb-5 p-4 bg-green-50 dark:bg-green-950/20 text-green-600 dark:text-green-400 rounded-2xl text-sm font-semibold border border-green-100 dark:border-green-900/30">
            {apiSuccess}
          </div>
        )}

        <form onSubmit={handleSaveApiSettings} className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
              Gemini API Key
            </label>
            {hasGeminiKey && maskedKey && (
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-2 font-mono">
                Current key: {maskedKey}
              </p>
            )}
            <input
              type="password"
              value={geminiApiKey}
              onChange={(e) => setGeminiApiKey(e.target.value)}
              placeholder={hasGeminiKey ? "Enter a new key to replace..." : "Paste your Google AI Studio Gemini API key..."}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-950/40 border border-gray-200 dark:border-white/10 rounded-2xl text-sm text-gray-900 dark:text-white font-semibold focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
            />
          </div>

          <label className="flex items-center gap-3 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={autoTranslateEs}
              onChange={(e) => setAutoTranslateEs(e.target.checked)}
              className="w-4 h-4 accent-purple-600 rounded"
            />
            <span className="text-sm font-bold text-gray-700 dark:text-gray-300">
              Translate new pages to all active languages ({activeLocaleBadges}) automatically before publishing
            </span>
          </label>

          <div className="pt-2 flex items-center justify-between gap-4">
            <div>
              {hasGeminiKey && (
                <button
                  type="button"
                  disabled={savingApi}
                  onClick={handleRemoveApiKey}
                  className="px-4 py-2.5 text-xs font-bold text-red-500 hover:bg-red-500/10 rounded-xl cursor-pointer disabled:opacity-50"
                >
                  Remove Key
                </button>
              )}
            </div>
            <button
              type="submit"
              disabled={savingApi}
              className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-2xl text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-purple-600/20 cursor-pointer"
            >
              {savingApi ? "Saving..." : "Save API Settings"}
            </button>
          </div>
        </form>
      </div>

      {/* Change Password Card */}
      <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-white/5 rounded-3xl p-6 md:p-8 shadow-sm max-w-2xl">
        <h3 className="text-lg font-black text-[#0F0728] dark:text-white mb-6">Change Password</h3>

        {error && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 rounded-2xl text-sm font-semibold border border-red-100 dark:border-red-900/30">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-6 p-4 bg-green-50 dark:bg-green-950/20 text-green-600 dark:text-green-400 rounded-2xl text-sm font-semibold border border-green-100 dark:border-green-900/30">
            {success}
          </div>
        )}

        <form onSubmit={handleChangePassword} className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
              Current Password
            </label>
            <input
              type="password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-950/40 border border-gray-200 dark:border-white/10 rounded-2xl text-sm text-gray-900 dark:text-white font-semibold focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
              New Password
            </label>
            <input
              type="password"
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-950/40 border border-gray-200 dark:border-white/10 rounded-2xl text-sm text-gray-900 dark:text-white font-semibold focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
              Confirm New Password
            </label>
            <input
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-950/40 border border-gray-200 dark:border-white/10 rounded-2xl text-sm text-gray-900 dark:text-white font-semibold focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
            />
          </div>

          <div className="pt-4 flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-2xl text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-purple-600/20"
            >
              {loading ? "Updating..." : "Update Password"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
