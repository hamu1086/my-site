import { festivals } from "@/data/festivals";
import Image from "next/image";

export const metadata = {
  title: "愛知の祭り | 伊藤優太",
};

export default function FestivalsPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-16">
      <h1 className="font-mincho text-center text-3xl tracking-wide text-kon">
        愛知の祭りについて
      </h1>
      <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-relaxed text-sumi/75">
        尾張の地で育まれた祭りの記録です。
      </p>

      <div className="mt-14 grid gap-14 md:gap-16">
        {festivals.map((f) => (
          <article
            key={f.slug}
            className="overflow-hidden rounded-sm border border-enji/15 bg-white/90 shadow-sm"
          >
            <div className="grid gap-0 md:grid-cols-[min(380px,42%)_1fr]">
              <div className="relative aspect-[4/5] w-full bg-kon/5 md:aspect-auto md:min-h-[280px]">
                <Image
                  src={f.image}
                  alt={f.title}
                  fill
                  className="object-cover"
                  sizes="(max-width:768px) 100vw, 380px"
                />
              </div>
              <div className="flex flex-col justify-center p-8 md:p-10">
                <h2 className="font-mincho text-2xl tracking-wide text-kon">
                  {f.title}
                </h2>
                <p className="mt-6 whitespace-pre-wrap text-sm leading-relaxed text-sumi/90 md:text-base">
                  {f.description}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
