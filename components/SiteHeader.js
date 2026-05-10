import Link from "next/link";

const links = [
  { href: "/", label: "トップ" },
  { href: "/profile", label: "プロフィール" },
  { href: "/festivals", label: "愛知の祭り" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  return (
    <header className="border-b border-enji/20 bg-white/80 backdrop-blur-sm pattern-seigaiha">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-5 py-4">
        <Link
          href="/"
          className="font-mincho text-lg tracking-widest text-kon transition hover:text-enji"
        >
          伊藤優太
        </Link>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm tracking-wide">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-kon/90 transition hover:text-enji"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
