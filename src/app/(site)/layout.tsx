import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { RevealRoot } from "@/components/motion";

/**
 * Chrome for the real site. Concept explorations live outside this group so
 * they can own the entire viewport without a header fighting them.
 */
export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // `grain` lays a fixed noise overlay over the viewport; it belongs to the
    // site's look, not to the concept pages.
    <div className="grain">
      <SiteHeader />
      <RevealRoot>
        <main id="main">{children}</main>
      </RevealRoot>
      <SiteFooter />
    </div>
  );
}
