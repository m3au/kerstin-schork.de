import type { Metadata, Viewport } from "next";
import { BackToTop } from "@/components/BackToTop";
import { rootSiteMetadata } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = rootSiteMetadata;

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#3c5935" },
    { media: "(prefers-color-scheme: dark)", color: "#2c4327" },
  ],
};

const reducedMotionBoot = `
(function () {
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.documentElement.setAttribute("data-reduced-motion", "true");
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: reducedMotionBoot }} />
      </head>
      <body>
        <a className="skip" href="#main-content">
          Zum Inhalt springen
        </a>
        {children}
        <BackToTop />
      </body>
    </html>
  );
}