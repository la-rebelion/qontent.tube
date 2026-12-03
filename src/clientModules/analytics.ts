// Fire a Reddit Pixel PageVisit on client-side (SPA) navigations.
// The initial page load is tracked by the inline snippet in docusaurus.config.ts.
declare global {
  interface Window {
    rdt?: (...args: unknown[]) => void;
  }
}

export function onRouteDidUpdate({
  location,
  previousLocation,
}: {
  location: Location;
  previousLocation: Location | null;
}) {
  if (previousLocation && location.pathname !== previousLocation.pathname) {
    window.rdt?.("track", "PageVisit");
  }
}
