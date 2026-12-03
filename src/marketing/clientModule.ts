// Page views for client-side (SPA) navigations (docusaurus-marketing-kit).
// Replaces @docusaurus/plugin-google-gtag's client module. GA respects Consent
// Mode on its own; window.rdt only exists after advertising consent.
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
