export const site = {
  name: "Zenvelyra",
  description:
    "Zenvelyra makes calm, practical apps. Our first product is Fly Ready, a travel-day companion for low-cost-airline passengers in Europe.",
  generalEmail: "support@zenvelyra.com",
  locale: "en",
} as const;

export const flyReady = {
  name: "Fly Ready",
  tagline: "Calm preparation for low-cost flights",
  description:
    "Fly Ready helps European low-cost-airline passengers keep flight details, check-in timing, reminders, and travel documents in one place on their phone.",
  androidPackage: "com.zenvelyra.flyready",
  googlePlayUrl:
    "https://play.google.com/store/apps/details?id=com.zenvelyra.flyready",
  // Set once the App Store listing is public; CTAs only render store links that exist.
  appStoreUrl: null as string | null,
  supportEmail: "support+flyready@zenvelyra.com",
  independenceNotice:
    "Fly Ready is an independent app. It is not affiliated with, endorsed by, or operated by any airline.",
} as const;

export const routes = {
  home: "/",
  flyReady: "/fly-ready/",
  flyReadyPrivacy: "/fly-ready/privacy/",
  flyReadySupport: "/fly-ready/support/",
} as const;

export type NavItem = { label: string; href: string };

export const primaryNav: readonly NavItem[] = [
  { label: "Fly Ready", href: routes.flyReady },
  { label: "Support", href: routes.flyReadySupport },
];

/** Rendered under a "Fly Ready" heading in the footer. */
export const footerNav: readonly NavItem[] = [
  { label: "Overview", href: routes.flyReady },
  { label: "Support", href: routes.flyReadySupport },
  { label: "Privacy policy", href: routes.flyReadyPrivacy },
];
