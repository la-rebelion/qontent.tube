// Swizzled (wrap) Root: mounts the cookie consent banner on every page.
import type { ReactNode } from "react";
import ConsentBanner from "@site/src/components/consent/ConsentBanner";

export default function Root({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <ConsentBanner />
    </>
  );
}
