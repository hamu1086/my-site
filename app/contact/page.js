export const metadata = {
  title: "Contact | 伊藤優太",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="font-mincho text-center text-3xl tracking-wide text-kon">
        Contact
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-center text-sm text-sumi/75">
        お気軽にご連絡ください。
      </p>

      <ul className="mx-auto mt-12 max-w-lg space-y-6 rounded-sm border border-enji/15 bg-white/90 p-8 shadow-sm">
        <li>
          <p className="text-sm font-medium tracking-wide text-enji">
            Instagram
          </p>
          <a
            href="https://www.instagram.com/hamukun_110/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block text-lg text-kon underline-offset-4 transition hover:text-enji hover:underline"
          >
            @hamukun_110
          </a>
        </li>
        <li>
          <p className="text-sm font-medium tracking-wide text-enji">Gmail</p>
          <a
            href="mailto:itohamu1086@gmail.com"
            className="mt-2 inline-block break-all text-lg text-kon underline-offset-4 transition hover:text-enji hover:underline"
          >
            itohamu1086@gmail.com
          </a>
        </li>
      </ul>
    </div>
  );
}
