"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Download, ExternalLink, Share, X } from "lucide-react";
import {
  detectInstallEnvironment,
  shouldTriggerZivviInstall,
  type BeforeInstallPromptEvent,
  type InstallEnvironment,
} from "@open-feed/zivvi-install";

interface ZivviInstallBannerProps {
  forceOpen?: boolean;
  onClose?: () => void;
}

const emptySubscribe = () => () => {};

function getClientInstallEnv(): InstallEnvironment {
  const isStandalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    Boolean((navigator as Navigator & { standalone?: boolean }).standalone);
  return detectInstallEnvironment(navigator.userAgent, isStandalone);
}

function getClientZivviTrigger(): boolean {
  return shouldTriggerZivviInstall(window.location.search);
}

export function ZivviInstallBanner({ forceOpen = false, onClose }: ZivviInstallBannerProps) {
  const env = useSyncExternalStore(emptySubscribe, getClientInstallEnv, () => "standalone");
  const triggeredByQuery = useSyncExternalStore(emptySubscribe, getClientZivviTrigger, () => false);
  const [dismissedQuery, setDismissedQuery] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }

    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    return () => window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
  }, []);

  const visible = (forceOpen || (triggeredByQuery && !dismissedQuery)) && env !== "standalone";
  if (!visible) return null;

  const dismiss = () => {
    setDismissedQuery(true);
    onClose?.();
  };

  const triggerNativeInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    setDeferredPrompt(null);
    dismiss();
  };

  return (
    <div className="fixed inset-x-0 bottom-4 z-50 mx-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-zinc-800 bg-zinc-900/95 p-4 shadow-2xl backdrop-blur">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium tracking-wide text-sky-400 uppercase">
            Powered by Zivvi PWA
          </p>
          <h2 className="mt-0.5 text-sm font-semibold text-zinc-100">
            Install Open Feed to your Home Screen
          </h2>
        </div>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss install banner"
          className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {env === "in-app-webview" && (
        <p className="mt-2 flex items-center gap-2 text-xs text-zinc-300">
          <ExternalLink className="h-4 w-4 shrink-0 text-amber-400" />
          Open this link in Safari or Chrome first — in-app browsers block PWA installation.
        </p>
      )}

      {env === "ios-safari" && (
        <p className="mt-2 flex items-center gap-2 text-xs text-zinc-300">
          <Share className="h-4 w-4 shrink-0 text-sky-400" />
          Tap Safari&apos;s <strong className="text-zinc-100">Share</strong> icon below, then tap{" "}
          <strong className="text-zinc-100">Add to Home Screen</strong> for full-screen playback.
        </p>
      )}

      {(env === "android-chrome" || env === "desktop") && (
        <div className="mt-3 flex items-center justify-between gap-3">
          <p className="text-xs text-zinc-400">
            Full-screen vertical swipe, instant updates, and ~97% web creator payouts.
          </p>
          {deferredPrompt ? (
            <button
              type="button"
              onClick={triggerNativeInstall}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-sky-500 px-3 py-2 text-xs font-semibold text-zinc-950 hover:bg-sky-400"
            >
              <Download className="h-3.5 w-3.5" />
              Install
            </button>
          ) : (
            <span className="shrink-0 rounded-xl border border-zinc-700 px-2.5 py-1.5 text-[11px] text-zinc-300">
              Use browser Install icon
            </span>
          )}
        </div>
      )}
    </div>
  );
}
