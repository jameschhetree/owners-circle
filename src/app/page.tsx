import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { OwnersCircleHome } from "@/components/OwnersCircleHome";
import "./live-home.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-oc-sans",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-oc-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Owner's Circle Podcast",
  description:
    "Owner's Circle: long-form conversations with owners, entrepreneurs and creatives. Watch on YouTube, TikTok and Instagram.",
  openGraph: {
    title: "Owner's Circle Podcast",
    description:
      "Long-form conversations with owners, entrepreneurs and creatives.",
    images: ["https://i.ytimg.com/vi/c0nzVO9jPK8/maxresdefault.jpg"],
  },
};

export default function Home() {
  return (
    <div className={`oc-live ${manrope.variable} ${cormorant.variable}`}>
      <OwnersCircleHome />
    </div>
  );
}
