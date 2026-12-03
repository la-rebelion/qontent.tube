// Swizzled (wrap) Root (docusaurus-marketing-kit): Root persists across
// client-side navigations, so the banner and exit-intent modal mount once.
import type { ReactNode } from "react";
import ConsentBanner from "@site/src/marketing/ConsentBanner";
import ExitIntentModal from "@site/src/marketing/ExitIntentModal";

export default function Root({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <ConsentBanner />
      <ExitIntentModal />
    </>
  );
}
