// Marketing & consent configuration (docusaurus-marketing-kit).
// Imported by docusaurus.config.ts (head tags) and by src/marketing/* (client).
// Leave an ID empty ("") to disable that tool entirely.

export const marketing = {
  /** Short site prefix for localStorage keys and DOM events, e.g. "qt". */
  prefix: "qt",
  ga4Id: "G-8LXHQK6XEX", // "G-XXXXXXX"
  gtmId: "GTM-582KKGFV", // "GTM-XXXXXXX"
  redditPixelId: "a2_js0xy1lpq4o1", // "a2_xxxxxxxx"
  hubspot: {
    portalId: "21339207",
    /**
     * When the HubSpot tracking code may load. Non-HubSpot (collected) forms
     * only capture leads while it is loaded:
     * - "always": load on every page (lead capture never depends on the banner).
     * - "analytics" / "marketing": load only after that consent.
     */
    loadWhen: "always" as "always" | "analytics" | "marketing",
  },
  consent: {
    /** Bump when trackers or the privacy policy change: everyone is asked again. */
    version: 1,
    privacyUrl: "/privacy",
  },
  newsletter: {
    title: "Get Qontent Tube release notes",
    description: "New releases, voice-production tips, and early access to features. No spam, unsubscribe anytime.",
    /** Days to wait before showing the exit-intent popup again after a dismiss. */
    cooldownDays: 14,
    /** Exit intent needs a mouse: below this width it never triggers. */
    minViewportWidth: 960,
    exitIntent: true,
  },
};

export const consentStorageKey = `${marketing.prefix}-consent`;

/** Head tags for docusaurus.config.ts `headTags`. Order matters (see SKILL.md). */
export function marketingHeadTags(isDevelopment: boolean) {
  const { ga4Id, gtmId, hubspot } = marketing;
  const tags: {
    tagName: string;
    attributes: Record<string, string>;
    innerHTML?: string;
  }[] = [
    {
      // 1. Google Consent Mode defaults + re-apply a stored choice (honoring GPC),
      //    before any Google tag can read the dataLayer.
      tagName: "script",
      attributes: {},
      innerHTML: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});try{var c=JSON.parse(localStorage.getItem('${consentStorageKey}'));if(c&&c.version===${marketing.consent.version}){var m=c.marketing&&navigator.globalPrivacyControl!==true?'granted':'denied';gtag('consent','update',{analytics_storage:c.analytics?'granted':'denied',ad_storage:m,ad_user_data:m,ad_personalization:m})}}catch(e){}`,
    },
  ];
  if (isDevelopment) return tags;
  if (ga4Id) {
    tags.push(
      {
        tagName: "script",
        attributes: {
          async: "true",
          src: `https://www.googletagmanager.com/gtag/js?id=${ga4Id}`,
        },
      },
      {
        tagName: "script",
        attributes: {},
        innerHTML: `gtag('js',new Date());gtag('config','${ga4Id}');`,
      },
    );
  }
  if (gtmId) {
    tags.push({
      tagName: "script",
      attributes: {},
      innerHTML: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`,
    });
  }
  if (hubspot.portalId && hubspot.loadWhen === "always") {
    tags.push({
      tagName: "script",
      attributes: {
        async: "true",
        defer: "true",
        type: "text/javascript",
        id: "hs-script-loader",
        src: `//js.hs-scripts.com/${hubspot.portalId}.js`,
      },
    });
  }
  return tags;
}
