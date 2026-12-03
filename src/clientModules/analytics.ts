// Page views for client-side (SPA) navigations. Replaces the client module of
// @docusaurus/plugin-google-gtag, which is no longer used (see the headTags in
// docusaurus.config.ts). window.rdt only exists after advertising consent;
// GA respects Consent Mode on its own.
export function onRouteDidUpdate({
  location,
  previousLocation,
}: {
  location: Location;
  previousLocation: Location | null;
}) {
  if (
    !previousLocation ||
    (location.pathname === previousLocation.pathname &&
      location.search === previousLocation.search &&
      location.hash === previousLocation.hash)
  ) {
    return;
  }
  if (location.pathname !== previousLocation.pathname) {
    window.rdt?.("track", "PageVisit");
  }
  // The document title updates on the next tick (react-helmet-async).
  setTimeout(() => {
    window.gtag?.(
      "set",
      "page_path",
      location.pathname + location.search + location.hash,
    );
    window.gtag?.("event", "page_view");
  });
}
