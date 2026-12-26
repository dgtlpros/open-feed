export type InstallEnvironment =
  | "standalone"
  | "in-app-webview"
  | "ios-safari"
  | "android-chrome"
  | "desktop";

export interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
  prompt(): Promise<void>;
}

const IN_APP_WEBVIEW_PATTERN = /FBAN|FBAV|Instagram|TikTok|BytedanceWebview|Line\/|Twitter|Snapchat/i;

export function shouldTriggerZivviInstall(search: string): boolean {
  const params = new URLSearchParams(search);
  return params.get("zivvi_install") === "1";
}

export function detectInstallEnvironment(
  userAgent: string,
  isStandalone: boolean
): InstallEnvironment {
  if (isStandalone) {
    return "standalone";
  }

  if (IN_APP_WEBVIEW_PATTERN.test(userAgent)) {
    return "in-app-webview";
  }

  const isIOS = /iPhone|iPad|iPod/i.test(userAgent);
  if (isIOS) {
    return "ios-safari";
  }

  const isAndroid = /Android/i.test(userAgent);
  if (isAndroid) {
    return "android-chrome";
  }

  return "desktop";
}
