export interface Dictionary {
  meta: {
    siteName: string;
    homeTitle: string;
    homeDescription: string;
    assetsTitle: string;
    assetsDescription: string;
    privacyTitle: string;
    privacyDescription: string;
  };
  nav: {
    skipToContent: string;
    games: string;
    assets: string;
    studio: string;
    privacy: string;
    contact: string;
    menuOpen: string;
    menuClose: string;
    languageLabel: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    pauseMotion: string;
    playMotion: string;
  };
  games: {
    heading: string;
    subheading: string;
    filters: {
      all: string;
      mobile: string;
      pc: string;
    };
    emptyPcTitle: string;
    emptyPcBody: string;
    viewGame: string;
    backToGames: string;
    status: {
      'coming-soon': string;
      released: string;
      'in-development': string;
    };
    platforms: {
      android: string;
      ios: string;
      pc: string;
    };
    detail: {
      platformsLabel: string;
      storeTitle: string;
      storeSoonNote: string;
      googlePlay: string;
      appStore: string;
      steam: string;
      itch: string;
      comingSoonStore: string;
      trailerTitle: string;
      trailerPlaceholderTitle: string;
      trailerPlaceholderBody: string;
      screenshotsTitle: string;
      screenshotsEmptyNote: string;
      lightboxClose: string;
      lightboxPrev: string;
      lightboxNext: string;
      featuresTitle: string;
      changelogTitle: string;
      legalTitle: string;
      legalBody: string;
      legalLink: string;
    };
  };
  assetsSection: {
    badge: string;
    heading: string;
    body: string;
    cta: string;
    comingSoonTag: string;
    emptyPageTitle: string;
    emptyPageBody: string;
    backHome: string;
    unityVersion: string;
    featuresTitle: string;
    changelogTitle: string;
  };
  studio: {
    heading: string;
    lead: string;
    pillars: Array<{
      title: string;
      body: string;
    }>;
  };
  contact: {
    heading: string;
    body: string;
    emailLabel: string;
    privacyNotePrefix: string;
    privacyNoteLink: string;
  };
  footer: {
    rights: string;
    home: string;
    games: string;
    assets: string;
    privacy: string;
  };
}
