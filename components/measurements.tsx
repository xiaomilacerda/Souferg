import { pages } from "@/lib/pages";

// Referência corporal feminina da Ave Têxtil em cm, independente do estoque.
const sizes = [
  { name: "P", bust: "82–86", waist: "66–70", hip: "88–92", upper: 40, lower: 100 },
  { name: "M", bust: "90–94", waist: "74–78", hip: "96–100", upper: 42, lower: 102 },
  { name: "G", bust: "98–102", waist: "82–86", hip: "104–108", upper: 44, lower: 104 },
  { name: "GG", bust: "106–110", waist: "90–94", hip: "112–116", upper: 46, lower: 106 },
];

export function Measurements() {
  const guide = pages["guia-de-medidas"];
  return (
    <div className="measure">
      <table>
        <caption>Medidas do corpo <span>(cm)</span></caption>
        <thead>
          <tr>
            <th scope="col">Tamanho</th>
            <th scope="col">Busto</th>
            <th scope="col">Cintura</th>
            <th scope="col">Quadril</th>
            <th scope="col" className="height-col">Altura do corpo superior</th>
            <th scope="col" className="height-col">Altura do corpo inferior</th>
          </tr>
        </thead>
        <tbody>
          {sizes.map(({name, bust, waist, hip, upper, lower}) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              <td>{bust}</td>
              <td>{waist}</td>
              <td>{hip}</td>
              <td className="height-col">{upper}</td>
              <td className="height-col">{lower}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <table className="height-table">
        <caption>Alturas do corpo <span>(cm)</span></caption>
        <thead>
          <tr>
            <th scope="col">Tamanho</th>
            <th scope="col">Corpo superior</th>
            <th scope="col">Corpo inferior</th>
          </tr>
        </thead>
        <tbody>
          {sizes.map(({name, upper, lower}) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              <td>{upper}</td>
              <td>{lower}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 text-sm">Referência de modelagem feminina da Ave Têxtil. Os valores correspondem às medidas do seu corpo. Os tamanhos oferecidos variam conforme a peça.</p>
      <h3 className="editorial text-3xl mt-8 mb-3">Como se medir</h3>
      <p className="mb-5">Para tops, camisetas e jaquetas, compare busto e cintura. Para shorts, bermudas e leggings, compare cintura e quadril. Para conjuntos, confira as três medidas.</p>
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
        <strong className="block mb-1">Ficou entre dois tamanhos?</strong>
        Se uma medida ficar entre as faixas ou se suas medidas indicarem tamanhos diferentes, fale com a FERG. Informe a peça e suas medidas em centímetros para receber orientação sobre o caimento.
      </p>
    </div>
  );
}
