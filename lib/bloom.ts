/**
 * Module: bloomConfig
 * Context: See docs/design/DESIGN-SYSTEM.md (Product pages) — product pages (IshBloom).
 * Product links, official social profiles and availability. Version 1.0 is public on the US App Store.
 * Exports: bloomConfig
 */
export const bloomConfig = {
  name: "IshBloom",
  url: "https://bloom.ishverse.com",
  appStore: "https://apps.apple.com/app/id6831700527",
  support: "support@ishverse.com",
  /** Official IshBloom profiles, listed as `sameAs` in the game's structured data. */
  social: {
    facebook: "https://www.facebook.com/profile.php?id=61596765156657",
    instagram: "https://www.instagram.com/ishbloomgame",
    x: "https://x.com/IshBloomGame",
    youtube: "https://www.youtube.com/@ishbloomgame",
    tiktok: "https://www.tiktok.com/@ishbloomgame",
    whatsapp: "https://whatsapp.com/channel/0029VbEbZUaL2ATufgLF2d3R",
  },
  xHandle: "@IshBloomGame",
} as const;
