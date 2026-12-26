import type { Metadata } from "next";
import { BackToTop } from "@/components/BackToTop";
import { withBasePath } from "@/lib/paths";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://kerstin-schork.de/v2"),
  robots: {
    index: false,
    follow: false,
  },
  title: {
    default: "Kerstin Schork · Mobile Wundversorgung",
    template: "%s · Kerstin Schork",
  },
  description:
    "Examinierte Altenpflegefachkraft und ICW-zertifizierte Wundexpertin. Private mobile Wundversorgung zu Hause im Raum Miltenberg und Amorbach.",
  authors: [{ name: "Kerstin Schork" }],
  openGraph: {
    title: "Kerstin Schork · Mobile Wundversorgung",
    description:
      "Private mobile Wundversorgung zu Hause im Raum Miltenberg und Amorbach.",
    url: "https://kerstin-schork.de/v2/",
    locale: "de_DE",
    images: [
      {
        url: withBasePath("/og.jpg"),
        width: 1200,
        height: 630,
        alt: "Kerstin Schork, mobile Wundversorgung",
      },
    ],
    type: "website",
    emails: ["kontakt@kerstin-schork.de"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kerstin Schork · Mobile Wundversorgung",
    description:
      "Private mobile Wundversorgung zu Hause im Raum Miltenberg und Amorbach.",
    images: [withBasePath("/og.jpg")],
  },
  icons: {
    icon: [{ url: withBasePath("/icon.svg"), type: "image/svg+xml" }],
  },
};

const reducedMotionBoot = `
(function () {
  try {
    var stored = localStorage.getItem("kerstin-reduced-motion");
    if (stored === "true" || stored === "false") {
      document.documentElement.setAttribute("data-reduced-motion", stored);
      return;
    }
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
      <body className="site-body">
        <a className="skip" href="#main-content">
          Zum Inhalt springen
        </a>
        {children}
        <BackToTop />
      </body>
    </html>
  );
}