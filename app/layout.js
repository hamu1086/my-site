import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { Noto_Serif_JP } from "next/font/google";
import "./globals.css";

const notoSerifJp = Noto_Serif_JP({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-noto-serif",
  display: "swap",
});

export const metadata = {
  title: "伊藤優太 | ポートフォリオ",
  description: "伊藤優太のポートフォリオサイト",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja" className={notoSerifJp.variable}>
      <body className="font-mincho flex min-h-screen flex-col pattern-seigaiha">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
