import { Measurements } from "@/components/measurements";
import { pages } from "@/lib/pages";
import { contact, social } from "@/lib/catalog";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
type Props = { params: Promise<{ info: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(pages).map((info) => ({ info }));
}
export async function generateMetadata({ params }: Props) {
  const { info } = await params,
    p = pages[info];
  if (!p) notFound();
  return {
    title: p.title + " | FERG",
    description: p.intro,
    alternates: { canonical: "/" + info },
    openGraph: {
      title: p.title + " | FERG",
      description: p.intro,
      url: "/" + info,
      images: ["/images/brand/ferg-campanha-hero.webp"],
    },
  };
}
export default async function Info({ params }: Props) {
  const { info } = await params,
    p = pages[info];
  if (!p) notFound();
  const brand = info === "nossa-historia";
  return (
    <main className="wrap section max-w-3xl info">
      <Link className="eyebrow" href="/#colecao">
        ← Coleção FERG
      </Link>
      <h1 className="title !mt-6">{p.title}</h1>
      <p className="text-lg mb-9">{p.intro}</p>
      {brand && (
        <Image
          src="/images/brand/ferg-campanha-hero.webp"
          width={900}
          height={600}
          alt="Mulheres da campanha Nova essência da FERG"
          priority
        />
      )}
      {info === "guia-de-medidas" ? (
        <Measurements />
      ) : (
        p.blocks.map(([title, copy]) =>
          info === "perguntas-frequentes" ? (
            <details key={title}>
              <summary>{title}</summary>
              <p>{copy}</p>
            </details>
          ) : (
            <section
              key={title}
              id={title === "Manifesto" ? "manifesto" : undefined}
              className="border-t py-6"
            >
              <h2 className="editorial text-3xl mb-3">{title}</h2>
              <p className="leading-7">{copy}</p>
            </section>
          ),
        )
      )}
      <nav
        aria-label="Veja também"
        className="flex flex-wrap gap-x-6 mt-5 text-sm"
      >
        {[
          "guia-de-medidas",
          "entregas",
          "trocas",
          "atendimento",
          "cuidados",
          "perguntas-frequentes",
        ]
          .filter((id) => id !== info)
          .map((id) => (
            <Link className="underline py-3" href={"/" + id} key={id}>
              {pages[id].title}
            </Link>
          ))}
      </nav>
      <div className="max-w-sm mt-7">
        {brand ? (
          <Link className="cta" href="/#colecao">
            Descubra a coleção
          </Link>
        ) : (
          <a
            className="cta"
            target="_blank"
            rel="noreferrer"
            href={contact("Olá! " + p.ask)}
          >
            Falar com a FERG no WhatsApp
          </a>
        )}
        {info === "atendimento" && (
          <a href={social} className="action mt-4">
            @ferg_movimento
          </a>
        )}
      </div>
    </main>
  );
}
