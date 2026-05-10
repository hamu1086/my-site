import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-enji/25 bg-kon text-[#f5f0e6] pattern-ichimatsu">
      <div className="mx-auto max-w-5xl px-5 py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mincho text-lg tracking-[0.2em]">伊藤優太</p>
            <p className="mt-2 text-sm text-[#f5f0e6]/75">
              愛知の祭りとともに — ポートフォリオ
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <Link href="/" className="hover:text-kin">
              トップ
            </Link>
            <Link href="/profile" className="hover:text-kin">
              プロフィール
            </Link>
            <Link href="/festivals" className="hover:text-kin">
              愛知の祭り
            </Link>
            <Link href="/contact" className="hover:text-kin">
              Contact
            </Link>
          </nav>
        </div>
        <p className="mt-8 border-t border-white/10 pt-6 text-center text-xs text-[#f5f0e6]/55">
          © {new Date().getFullYear()} Yuta Ito. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
