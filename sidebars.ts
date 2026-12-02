import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebars: SidebarsConfig = {
  guideSidebar: [
    "requirements",
    "getting-started",
    "writing-scripts",
    "rosters-and-voices",
    "record-your-lines",
    "generation-and-playback",
    {
      type: "category",
      label: "Studio & animation (0.2)",
      collapsed: false,
      items: [
        "studio-and-stage",
        "storyboards",
        "guided-regeneration",
        "ai-drafting",
        "themes",
        "characters",
        "languages",
        "mobile-formats",
        "rendering",
      ],
    },
    {
      type: "category",
      label: "Real captures (0.3)",
      collapsed: false,
      items: [
        "product-demo-workflow",
        "capture-scenes",
        "validate-and-approve",
        "ai-adaptation",
      ],
    },
    {
      type: "category",
      label: "Product demos on repeat (0.4)",
      collapsed: false,
      items: [
        "capture-a-product-demo",
        "demo-recipes",
        "recording-takes",
        "productions",
        "agents-and-automation",
        "ci",
      ],
    },
    {
      type: "category",
      label: "Publish once (0.5)",
      collapsed: false,
      items: ["connected-accounts", "publish-composer", "publishing-to-youtube", "publishing-to-social-networks", "scheduled-publishing", "queue-and-results"],
    },
    {
      type: "category",
      label: "Idea to video (0.5)",
      collapsed: false,
      items: [
        "shows",
        "start-an-episode",
        "research-and-brief",
        "script-review",
        "episode-flow",
        "packaging",
        "topic-radar",
        "learn",
      ],
    },
    "files-and-storage",
    "desktop-and-troubleshooting",
  ],
};

export default sidebars;
