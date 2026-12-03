import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";
import { themes as prismThemes } from "prism-react-renderer";

// Hubspot account id
const hubspot = {
  accountId: "21339207",
};
const analytics = {
  ga4: "G-8LXHQK6XEX",
  gtm: "GTM-582KKGFV",
};
const isDevelopment = process.env.NODE_ENV !== "production";
const config: Config = {
  title: "Qontent Tube",
  tagline: "Turn Markdown scripts into multi-voice video narration",
  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },
  favicon: "img/qontent-tube-logo.png",
  url: "https://qontent.tube",
  baseUrl: "/",
  customFields: {
    checkoutApiUrl:
      process.env.QONTENT_CHECKOUT_API_URL ?? "https://api.qontent.tube",
    turnstileSiteKey:
      process.env.QONTENT_TURNSTILE_SITE_KEY ?? "0x4AAAAAAFfNdTc-k72PeqX-",
  },
  organizationName: "la-rebelion",
  projectName: "qontent.tube",
  onBrokenLinks: "throw",
  onBrokenAnchors: "throw",
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: "throw",
    },
  },
  i18n: {
    defaultLocale: "en",
    locales: ["en", "es"],
    localeConfigs: {
      en: {
        label: "English",
        htmlLang: "en-US",
      },
      es: {
        label: "Español",
        htmlLang: "es-MX",
      },
    },
  },
  presets: [
    [
      "classic",
      {
        docs: {
          sidebarPath: "./sidebars.ts",
          routeBasePath: "docs",
        },
        blog: {
          routeBasePath: "blog",
          showReadingTime: true,
          blogTitle: "Qontent Tube Blog",
          blogDescription:
            "Notes on writing, casting, and producing multi-voice narration.",
          feedOptions: {
            type: ["rss", "atom"],
            xslt: true,
          },
        },
        theme: {
          customCss: "./src/css/custom.css",
        },
        sitemap: {
          changefreq: "weekly",
          priority: 0.5,
          ignorePatterns: ["/tags/**"],
          filename: "sitemap.xml",
        },
      } satisfies Preset.Options,
    ],
  ],
  themeConfig: {
    image: "img/product/workspace-playback-preview-linux.png",
    metadata: [
      {
        name: "description",
        content:
          "Qontent Tube is a desktop voice studio for turning scene-based Markdown scripts into organized, multi-voice narration.",
      },
      { name: "theme-color", content: "#0c2028" },
    ],
    colorMode: {
      defaultMode: "light",
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: "Qontent Tube",
      logo: {
        alt: "Qontent Tube logo",
        src: "img/qontent-tube-logo.png",
      },
      items: [
        { href: "/#how-it-works", label: "How it works", position: "left" },
        { href: "/#product", label: "Product", position: "left" },
        { href: "/#use-cases", label: "Use cases", position: "left" },
        { href: "/#download", label: "Download", position: "left" },
        { href: "/#faq", label: "FAQ", position: "left" },
        {
          type: "docSidebar",
          sidebarId: "guideSidebar",
          label: "Docs",
          position: "right",
        },
        { to: "/blog", label: "Blog", position: "right" },
        {
          href: "/#download",
          label: "Download",
          position: "right",
          className: "navbar__cta",
        },
      ],
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
  plugins: [
    "docusaurus-plugin-copy-page-button",
    [
      "docusaurus-plugin-llms",
      {
        title: 'tie.md the SDD-first Documentation',
        description: 'A local-first visual control plane for SDD-first projects',
      },
    ]
  ],
  // Analytics load order matters: Google Consent Mode defaults ("denied") must
  // reach the dataLayer before GA4 and GTM. The preset's gtag/googleTagManager
  // plugins inject their tags first, so both are loaded here instead. A stored
  // choice (see src/lib/consent.ts) is re-applied before anything is measured.
  headTags: [
    {
      tagName: "script",
      attributes: {},
      innerHTML: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});try{var c=JSON.parse(localStorage.getItem('qt-consent'));if(c&&c.version===1){var m=c.marketing&&navigator.globalPrivacyControl!==true?'granted':'denied';gtag('consent','update',{analytics_storage:c.analytics?'granted':'denied',ad_storage:m,ad_user_data:m,ad_personalization:m})}}catch(e){}`,
    },
    ...(isDevelopment
      ? []
      : [
          {
            tagName: "script",
            attributes: {
              async: "true",
              src: `https://www.googletagmanager.com/gtag/js?id=${analytics.ga4}`,
            },
          },
          {
            tagName: "script",
            attributes: {},
            innerHTML: `gtag('js',new Date());gtag('config','${analytics.ga4}');`,
          },
          {
            tagName: "script",
            attributes: {},
            innerHTML: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${analytics.gtm}');`,
          },
        ]),
  ],
  clientModules: ["./src/clientModules/analytics.ts"],
  scripts: [
    {
      src: "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit",
      async: true,
      defer: true,
    },
  ],
};

export default config;
