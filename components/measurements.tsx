import { pages } from "@/lib/pages";
const rows = [
  ["Tops, camisetas e jaquetas", "Busto e cintura"],
  ["Shorts, bermudas e leggings", "Cintura e quadril"],
  ["Conjuntos", "Busto, cintura e quadril"],
];
export function Measurements() {
  const guide = pages["guia-de-medidas"];
  return (
    <div className="measure">
      <table className="w-full text-left text-sm mb-5">
        <caption className="text-left font-medium mb-3">
          Medidas para consultar seu tamanho
        </caption>
        <thead className="bg-mist">
          <tr>
            <th>Peça</th>
            <th>O que medir em cm</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([item, areas]) => (
            <tr key={item}>
              <td>{item}</td>
              <td>{areas}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex gap-4 items-start">
        <svg
          width="78"
          height="180"
          viewBox="0 0 100 224"
          fill="none"
          className="shrink-0"
          aria-hidden="true"
        >
          <path
            d="M38 5 Q38 18 16 21 C7 26 10 49 18 63 Q30 84 17 111 Q4 141 22 218 M62 5 Q62 18 84 21 C93 26 90 49 82 63 Q70 84 83 111 Q96 141 78 218 M40 218 50 151 60 218"
            stroke="#465e7f"
            strokeWidth="2"
          />
          {[48, 86, 129].map((y, i) => (
            <g key={y}>
              <path
                d={"M8 " + y + "h84"}
                stroke="#465e7f"
                strokeDasharray="4 2"
                strokeWidth="2"
              />
              <circle cx="50" cy={y} r="11" fill="#465e7f" />
              <text
                x="50"
                y={y + 5}
                textAnchor="middle"
                fill="white"
                fontSize="14"
              >
                {i + 1}
              </text>
            </g>
          ))}
        </svg>
        <div>
          {guide.blocks.slice(0, 3).map(([title, text], i) => (
            <div key={title} className="mb-4 text-[15px]">
              <b>
                {i + 1}. {title}
              </b>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
      <p className="p-4 bg-mist">
        A modelagem varia por peça. Confirme com a FERG qual tamanho corresponde
        às suas medidas antes de escolher P, M ou G.
      </p>
    </div>
  );
}
