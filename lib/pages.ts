type Info = {
  title: string;
  intro: string;
  blocks: [string, string][];
  ask: string;
};
export const pages: Record<string, Info> = {
  "guia-de-medidas": {
    title: "Guia de medidas",
    intro:
      "Use uma fita métrica flexível, sem apertar. Mantenha a fita paralela ao chão e anote as medidas em centímetros.",
    blocks: [
      [
        "Busto",
        "Passe a fita ao redor da parte mais cheia do busto, com os braços relaxados. Essa medida ajuda na escolha de tops, camisetas e jaquetas.",
      ],
      [
        "Cintura",
        "Meça a região onde o tronco se dobra quando você se inclina de lado. Respire normalmente.",
      ],
      [
        "Quadril",
        "Com os pés juntos, contorne a parte mais larga do quadril e dos glúteos.",
      ],
      [
        "Entre dois tamanhos?",
        "A modelagem e a compressão variam de peça para peça. Diga qual modelo você escolheu e peça as medidas correspondentes antes de decidir entre P, M e G.",
      ],
    ],
    ask: "Quero confirmar as medidas de uma peça.",
  },
  atendimento: {
    title: "Fale com a FERG",
    intro:
      "Escolha uma peça, tire dúvidas sobre o caimento ou peça ajuda para acompanhar seu pedido.",
    blocks: [
      [
        "Antes de escolher",
        "Informe o nome da peça, a cor e o tamanho que você procura. Para consultar a entrega, inclua seu CEP.",
      ],
      [
        "Já fez um pedido?",
        "Informe a referência do pedido e o que precisa resolver. Evite enviar senhas ou dados completos de cartão.",
      ],
    ],
    ask: "Preciso de ajuda com a loja.",
  },
  entregas: {
    title: "Entregas e frete",
    intro:
      "O valor do frete fica fora do subtotal da sacola. Consulte a entrega para o seu endereço antes de confirmar a compra.",
    blocks: [
      [
        "Como consultar",
        "Adicione as peças à sacola e toque em “Revisar no WhatsApp”. Na conversa, informe seu CEP para verificar as opções de entrega e o prazo estimado.",
      ],
      [
        "Antes de pagar",
        "Confira com a equipe o endereço, o prazo de envio, a previsão de chegada e o valor total com frete.",
      ],
      [
        "Acompanhar a entrega",
        "Se já comprou, informe a referência do pedido para consultar o andamento com a FERG.",
      ],
    ],
    ask: "Quero consultar frete e prazo de entrega.",
  },
  trocas: {
    title: "Trocas e devoluções",
    intro:
      "Para solicitar uma troca ou devolução, fale com a equipe FERG e identifique o pedido.",
    blocks: [
      [
        "O que informar",
        "Tenha em mãos a referência da compra, a data de recebimento e o nome da peça. Para trocar tamanho ou cor, indique a opção desejada.",
      ],
      [
        "Próximos passos",
        "Peça orientação sobre prazos, envio, eventuais custos e forma de reembolso para o seu caso. Confirme o endereço e as instruções antes de postar a peça.",
      ],
    ],
    ask: "Quero solicitar uma troca ou devolução.",
  },
  cuidados: {
    title: "Cuidados com as peças",
    intro:
      "O primeiro passo é conferir a etiqueta. Tecidos, elásticos, forros e acabamentos podem exigir cuidados diferentes.",
    blocks: [
      [
        "Lavagem",
        "Separe por cor e confira na etiqueta o método e a temperatura de lavagem. Feche os zíperes e retire objetos dos bolsos.",
      ],
      [
        "Secagem",
        "Verifique se a peça pode ir à secadora. Para preservar o formato, evite torcer tecidos com elastano.",
      ],
      [
        "Conservação",
        "Guarde as peças completamente secas e evite o contato da malha com superfícies ásperas.",
      ],
    ],
    ask: "Como devo cuidar da minha peça?",
  },
  "perguntas-frequentes": {
    title: "Perguntas frequentes",
    intro: "Da escolha da cor ao envio do pedido.",
    blocks: [
      [
        "Como faço um pedido?",
        "Selecione cor e tamanho, adicione as peças à sacola e envie a seleção pelo WhatsApp. Confira disponibilidade, pagamento e entrega com a equipe.",
      ],
      [
        "O que significa sob consulta?",
        "A equipe informa o preço da peça pelo WhatsApp. A sacola soma apenas os valores já apresentados.",
      ],
      [
        "As outras peças da foto estão incluídas?",
        "Confira o nome e a descrição do produto. Os acessórios e as peças de composição do look são vendidos separadamente, salvo os itens descritos como parte de um conjunto.",
      ],
      [
        "Como saber se a peça vai servir?",
        "Veja o guia de medidas e confirme o caimento do modelo pelo atendimento.",
      ],
      [
        "Como alterar uma escolha?",
        "Abra a sacola, toque em Editar opções e salve a nova cor ou tamanho. Para um pedido já enviado, fale com a equipe.",
      ],
    ],
    ask: "Tenho uma dúvida sobre a coleção.",
  },
  "nossa-historia": {
    title: "A mulher FERG",
    intro: "Seu movimento. Suas escolhas. Seu tempo.",
    blocks: [
      [
        "A marca",
        "Um treino, uma caminhada ou uma pausa no meio do dia. A FERG reúne peças que acompanham esses momentos e deixam espaço para cada mulher escolher como se vestir.",
      ],
      [
        "Manifesto",
        "Movimento também é mudar de ideia, respeitar uma pausa e encontrar o próprio ritmo. É escolher o que faz sentido para o seu corpo e para o seu dia. FERG. Movimento com consciência.",
      ],
    ],
    ask: "Quero conhecer melhor a coleção.",
  },
  privacidade: {
    title: "Privacidade na loja",
    intro:
      "Veja como funcionam a sacola, as preferências de navegação e o contato com a equipe.",
    blocks: [
      [
        "Dados no navegador",
        "Para recuperar sua sacola, o site grava neste navegador os identificadores das peças, tamanhos, cores e quantidades. Durante a sessão, o site também pode lembrar a última peça visitada e o tamanho escolhido por peça. Remova os itens ou limpe os dados do site para apagar essas informações.",
      ],
      [
        "Conversa pelo WhatsApp",
        "O botão de pedido abre uma mensagem com a seleção e o subtotal. Revise o texto antes de enviar. WhatsApp e Instagram são serviços externos com práticas próprias de privacidade.",
      ],
      [
        "Dúvidas sobre seus dados",
        "Para consultar como a equipe trata os dados do atendimento ou solicitar acesso, correção ou exclusão, entre em contato com a FERG.",
      ],
    ],
    ask: "Quero falar sobre meus dados pessoais.",
  },
  termos: {
    title: "Termos de uso",
    intro: "Como utilizar o catálogo e encaminhar uma seleção à FERG.",
    blocks: [
      [
        "Seleção na loja",
        "Confira a descrição, a cor e o tamanho antes de enviar o pedido. A sacola registra sua seleção sem reservar estoque.",
      ],
      [
        "Confirmação e pagamento",
        "O envio da mensagem inicia o atendimento. Confirme a disponibilidade, os preços pendentes, a forma de pagamento, o frete e o valor total na conversa.",
      ],
      [
        "Atendimento após a compra",
        "Guarde a confirmação do pedido para consultar a entrega ou solicitar uma troca ou devolução.",
      ],
    ],
    ask: "Tenho uma dúvida sobre o funcionamento da loja.",
  },
};
