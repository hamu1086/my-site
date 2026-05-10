import HeroSection from "@/components/HeroSection";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <section className="mx-auto max-w-5xl px-5 py-16">
        <h2 className="font-mincho text-center text-2xl tracking-wide text-kon">
          ごあいさつ
        </h2>
        <div className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-sumi/85 md:text-base">
          <p>
            このサイトでは、プロフィールや愛知の祭りについての紹介、お問い合わせ先を掲載しています。
            ナビゲーションから各ページへお進みください。
          </p>
        </div>
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <Link
            href="/profile"
            className="rounded-sm border border-enji bg-enji px-8 py-3 text-sm tracking-wide text-white shadow transition hover:bg-enji/90"
          >
            プロフィールへ
          </Link>
          <Link
            href="/festivals"
            className="rounded-sm border border-kon/40 bg-white px-8 py-3 text-sm tracking-wide text-kon shadow-sm transition hover:border-enji hover:text-enji"
          >
            愛知の祭りへ
          </Link>
        </div>
      </section>
    </>
  );
}
