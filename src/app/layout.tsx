import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ahmed Ali — Wedding Films | Bespoke Wedding Cinematography",
  description:
    "Timeless, story-led wedding films crafted for English and international destination couples. Hover any film to preview instantly with sound, or watch the full 1080p feature.",
  openGraph: {
    title: "Ahmed Ali — Wedding Films",
    description:
      "Bespoke wedding cinematography crafted with quiet restraint, natural light, and authentic sound.",
    type: "website",
    locale: "en_GB",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-GB"
      className={`${cormorant.variable} ${jakarta.variable} h-full`}
    >
      <body className="min-h-full flex flex-col selection:bg-[#c5a673]/25 selection:text-[#1a1916]">
        {children}
      </body>
    </html>
  );
}
