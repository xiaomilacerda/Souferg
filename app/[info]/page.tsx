import { Measurements } from "@/components/measurements";
import { pages } from "@/lib/pages";
import { contact, social } from "@/lib/catalog";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import styles from "./info.module.css";
import { ArrowUpRight, ArrowRight } from "lucide-react";

type Props = { params: Promise<{ info: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(pages).map((info) => ({ info }));
}
export async function generateMetadata({ params }: Props) {
  const { info } = await params,
    p = pages[info];
  if (!p) notFound();
  const title = p.title + " | FERG";
  return {
    title,
    description: p.intro,
    alternates: { canonical: "/" + info },
    openGraph: {
      title,
      description: p.intro,
      url: "/" + info,
      images: ["/images/brand/ferg-campanha-hero.webp"],
    },
  };
}

function Story() {
  return (
    <main className={styles.story}>
      <section className={styles.start}>
        <div>
          <p className="eyebrow">FERG &nbsp; / &nbsp; Nossa história</p>
          <h1 className="editorial">
            De um sonho de infância <em>a um movimento de vida.</em>
          </h1>
          <p>
            Antes de existir uma coleção, havia uma menina que adorava imaginar
            roupas, combinar peças e descobrir como se sentia em cada uma delas.
          </p>
          <p className="mt-4 font-medium">Essa menina era a Fer.</p>
        </div>
        <figure>
          <Image
            src="/images/brand/fernanda-infancia.webp"
            alt="Fernanda, fundadora da FERG, sorrindo com o rosto apoiado na mão quando criança"
            width={1200}
            height={570}
            sizes="(max-width:899px) 100vw, 640px"
            priority
            unoptimized
          />
          <figcaption>
            Fernanda na infância &nbsp; · &nbsp; Acervo pessoal
          </figcaption>
        </figure>
      </section>
      <section className={styles.identity}>
        <Image
          src="/images/brand/selo-ferg.png"
          width={513}
          height={486}
          sizes="(max-width:700px) 110px, 164px"
          alt="Selo da FERG com o beija-flor e a frase Movimento com consciência"
        />
        <div>
          {pages["nossa-historia"].blocks.slice(0, 2).map(([title, text]) => (
            <div key={title}>
              <h2 className="editorial">{title}</h2>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className={styles.manifest} id="manifesto">
        <p className="eyebrow">
          Manifesto &nbsp; / &nbsp; Movimento com consciência
        </p>
        <h2 className="editorial">{pages["nossa-historia"].blocks[2][0]}</h2>
        <p>{pages["nossa-historia"].blocks[2][1]}</p>
        <blockquote className="editorial">
          “A roupa faz parte da história.
          <br />
          Mas quem dá sentido a ela é você.”
        </blockquote>
        <Link className="cta" href="/#colecao">
          Descubra a coleção <ArrowRight size={17} aria-hidden />
        </Link>
      </section>
    </main>
  );
}
const channels = {
  atendimento: [
    "Atendimento ao cliente",
    "Produtos, tamanhos, pagamentos, trocas e devoluções.",
  ],
  pedidos: [
    "Pedidos e entregas",
    "Confirmação de compras, envio e rastreamento.",
  ],
  contato: [
    "Contato geral",
    "Informações sobre a marca, privacidade e outras solicitações.",
  ],
};
type Channel = keyof typeof channels;
const emails: Record<string, Channel[]> = {
  atendimento: ["atendimento", "pedidos", "contato"],
  entregas: ["pedidos"],
  trocas: ["atendimento"],
  privacidade: ["contato"],
  termos: ["atendimento", "contato"],
  "perguntas-frequentes": ["atendimento"],
};
function Emails({ info }: { info: string }) {
  return (
    <div className={styles.contacts}>
      {emails[info]?.map((key) => {
        const address = key + "@souferg.com.br";
        return (
          <a key={key} href={"mailto:" + address}>
            <span>
              <b>{channels[key][0]}</b>
              {info === "atendimento" && <small>{channels[key][1]}</small>}
              <span className={styles.email}>{address}</span>
            </span>
            <ArrowUpRight aria-hidden size={19} />
          </a>
        );
      })}
    </div>
  );
}
const related: Record<string, string[]> = {
  atendimento: [
    "perguntas-frequentes",
    "guia-de-medidas",
    "entregas",
    "trocas",
  ],
  "perguntas-frequentes": [
    "guia-de-medidas",
    "entregas",
    "trocas",
    "atendimento",
  ],
  entregas: ["trocas", "perguntas-frequentes", "atendimento"],
  trocas: ["entregas", "termos", "atendimento"],
  termos: ["entregas", "trocas", "privacidade", "atendimento"],
  privacidade: ["termos", "atendimento"],
  cuidados: ["guia-de-medidas", "perguntas-frequentes", "atendimento"],
  "guia-de-medidas": ["cuidados", "perguntas-frequentes", "atendimento"],
};
const guidance: Record<string, string> = {
  entregas: "Consultar frete pelo WhatsApp",
  trocas: "Solicitar atendimento pelo WhatsApp",
  atendimento: "Conversar pelo WhatsApp",
  privacidade: "Falar sobre meus dados",
  "guia-de-medidas": "Consultar medidas no WhatsApp",
};
function Questions() {
  const items = pages["perguntas-frequentes"].blocks;
  return (
    <>
      {[
        ["Peças e tamanhos", 0, 3],
        ["Compras e pagamentos", 3, 7],
        ["Entregas e trocas", 7, 10],
      ].map(([name, start, end]) => (
        <section key={name} className={styles.topic}>
          <h2 className="eyebrow">{name}</h2>
          {items.slice(Number(start), Number(end)).map(([q, answer]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </section>
      ))}
    </>
  );
}
export default async function Info({ params }: Props) {
  const { info } = await params,
    p = pages[info];
  if (!p) notFound();
  if (info === "nossa-historia") return <Story />;
  const legal = info === "privacidade" || info === "termos",
    help = info === "atendimento";
  const action = (
    <a
      className="cta"
      href={contact("Olá! " + p.ask)}
      target="_blank"
      rel="noreferrer"
    >
      {guidance[info] || "Falar com a FERG no WhatsApp"}
      <ArrowUpRight size={17} aria-hidden />
    </a>
  );
  return (
    <main className={styles.page}>
      <div className={styles.heading}>
        <Link className="eyebrow" href="/#colecao">
          ← Coleção FERG
        </Link>
        <h1 className="editorial">
          {help ? "Estamos aqui para você." : p.title}
        </h1>
        <p>{p.intro}</p>
        {help && action}
      </div>
      <div className={styles.body}>
        {legal && (
          <section className={styles.company}>
            <h2 className="eyebrow">
              {info === "privacidade"
                ? "Responsável pelos dados"
                : "Identificação da loja"}
            </h2>
            <p>
              FERNANDA RAMOS GONCALVES
              <br />
              CNPJ 66.274.487/0001-09
            </p>
            {info === "termos" && (
              <p>Rua Célia Regina, Monte Belo, Gravataí – RS</p>
            )}
            <a className={styles.email} href="mailto:contato@souferg.com.br">
              contato@souferg.com.br
            </a>
          </section>
        )}
        {help && <Emails info={info} />}
        {info === "guia-de-medidas" ? (
          <Measurements />
        ) : info === "perguntas-frequentes" ? (
          <Questions />
        ) : (
          p.blocks.map(([title, copy]) => (
            <section className={styles.block} key={title}>
              <h2 className="editorial">{title}</h2>
              <p>{copy}</p>
            </section>
          ))
        )}
        {help ? (
          <a href={social} className="action" target="_blank" rel="noreferrer">
            @ferg_movimento <ArrowUpRight aria-hidden />
          </a>
        ) : (
          <>
            {!legal && <Emails info={info} />}
            {action}
          </>
        )}
        <nav className={styles.related} aria-label="Veja também">
          <h2 className="eyebrow">Veja também</h2>
          {related[info]?.map((id) => (
            <Link href={"/" + id} key={id}>
              {pages[id].title}
              <ArrowRight aria-hidden size={15} />
            </Link>
          ))}
        </nav>
      </div>
    </main>
  );
}
