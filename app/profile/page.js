export const metadata = {
  title: "プロフィール | 伊藤優太",
};

const rows = [
  { label: "ニックネーム", value: "はむ" },
  { label: "出身", value: "愛知県" },
  { label: "所属", value: "慶應義塾大学環境情報学部" },
  { label: "コース", value: "unity18期" },
];

export default function ProfilePage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="font-mincho text-center text-3xl tracking-wide text-kon">
        プロフィール
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-center text-sm text-sumi/75">
        基本情報
      </p>

      <div className="mt-12 overflow-hidden rounded-sm border border-enji/15 bg-white/90 shadow-sm">
        <dl className="divide-y divide-enji/10">
          {rows.map((row) => (
            <div
              key={row.label}
              className="grid gap-2 px-6 py-5 sm:grid-cols-[160px_1fr] sm:items-center"
            >
              <dt className="text-sm font-medium tracking-wide text-enji">
                {row.label}
              </dt>
              <dd className="text-base text-kon">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
