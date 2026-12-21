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
      "Quer escolher uma peça ou precisa de ajuda com uma compra? Fale com a gente pelo WhatsApp ou escolha um dos e-mails abaixo.",
    blocks: [
      [
        "Sobre um pedido",
        "Informe seu nome, a referência da compra, se tiver, e uma breve descrição do que aconteceu. Se já estamos conversando por e-mail, responda na mesma conversa.",
      ],
      [
        "Cuide dos seus dados",
        "Não pedimos senhas, códigos de autenticação ou os dados completos do cartão pelo WhatsApp ou por e-mail.",
      ],
    ],
    ask: "Preciso de ajuda com a loja.",
  },
  entregas: {
    title: "Entregas e frete",
    intro:
      "O subtotal da sacola mostra o valor das peças com preço confirmado. A equipe calcula o frete pelo seu CEP antes de você fechar o pedido.",
    blocks: [
      [
        "Como consultar o frete",
        "Na sacola, toque em “Revisar no WhatsApp”. Envie a seleção e seu CEP na conversa. A equipe informa as opções de envio, o custo e o prazo total, incluindo a preparação e o transporte.",
      ],
      [
        "Antes de confirmar",
        "Confira o valor final com frete e o endereço completo, incluindo número, complemento, bairro, cidade e CEP. Se precisar corrigir algo, avise assim que possível. Depois do despacho, a alteração depende da transportadora.",
      ],
      [
        "Preparação e rastreamento",
        "A preparação começa após a confirmação do pagamento. Quando a transportadora fornecer um código de rastreamento, a FERG vai compartilhá-lo com você.",
      ],
      [
        "Se a entrega atrasar ou não houver ninguém em casa",
        "Informe a referência do pedido. Verificamos com a transportadora se haverá outra tentativa, retirada ou retorno da encomenda e orientamos você sobre as opções disponíveis.",
      ],
      [
        "Ao receber",
        "Confira a embalagem e as peças. Se faltar algo ou houver danos, avise a equipe. Fotos podem ajudar a identificar o problema, mas são opcionais.",
      ],
    ],
    ask: "Quero consultar o frete e o prazo de entrega.",
  },
  trocas: {
    title: "Trocas e devoluções",
    intro:
      "Você pode falar com a FERG pelo WhatsApp ou por e-mail. Se tiver a referência da compra, envie junto com o nome da peça e a data de recebimento.",
    blocks: [
      [
        "Desisti da compra online",
        "Você tem 7 dias corridos a partir do recebimento da peça para comunicar a desistência, sem precisar justificar. Basta avisar dentro do prazo, inclusive pelo canal da compra. A devolução é gratuita e o reembolso integral inclui o frete original.",
      ],
      [
        "Quero outro tamanho, cor ou modelo",
        "Diga qual peça você tem e qual opção prefere. A equipe confere a disponibilidade e explica as condições e eventuais custos da troca por preferência. Isso não limita o direito de arrependimento nem a garantia legal.",
      ],
      [
        "A peça veio com defeito, danificada ou diferente do pedido",
        "Descreva o que aconteceu. Se quiser, envie fotos para facilitar a análise. A FERG orientará sobre as soluções previstas no Código de Defesa do Consumidor e assumirá os custos de transporte cabíveis por defeito ou erro da loja.",
      ],
      [
        "Como devolver",
        "Aguarde as orientações de postagem ou coleta antes de enviar a peça. Embale-a de forma que fique protegida no transporte. Abrir a embalagem para examinar o produto não impede o arrependimento.",
      ],
      [
        "Como acompanhar o reembolso",
        "A FERG orienta sobre a restituição conforme a forma de pagamento utilizada. No cartão, a data em que o crédito aparece na fatura pode variar conforme a administradora. Para acompanhar, responda na mesma conversa do atendimento.",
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
    intro: "Da escolha do tamanho ao recebimento da sua peça.",
    blocks: [
      [
        "Como escolher meu tamanho?",
        "Abra o Guia de medidas na página da peça. Veja quais medidas tirar e consulte a equipe sobre o caimento do modelo antes de decidir.",
      ],
      [
        "A cor é igual à da foto?",
        "A iluminação do ensaio e os ajustes da tela podem alterar um pouco a tonalidade. Se estiver em dúvida, indique a peça e a cor ao falar com a gente.",
      ],
      [
        "O look inclui todas as peças da foto?",
        "Confira o nome e a descrição. As peças usadas para compor o look são vendidas separadamente, exceto as que fazem parte de um conjunto identificado.",
      ],
      [
        "Como comprar e confirmar o estoque?",
        "Escolha a cor e o tamanho, quando aplicável. Adicione a peça à sacola e toque em “Revisar no WhatsApp”. Envie a mensagem para conferir o estoque com a equipe. A sacola não reserva as peças.",
      ],
      [
        "O que significa “sob consulta”?",
        "A equipe informa o valor pelo WhatsApp. A sacola soma apenas os preços já confirmados. Confira o total de todas as peças e o frete antes de pagar.",
      ],
      [
        "Como faço o pagamento?",
        "A equipe apresenta as opções de pagamento na conversa, antes de você confirmar a compra. Guarde a confirmação enviada pelo atendimento.",
      ],
      [
        "Posso corrigir ou cancelar meu pedido?",
        "Na sacola, toque em “Editar opções” e salve a nova seleção. Se já enviou o pedido, fale com a FERG assim que possível. A alteração depende da etapa do envio. Consulte também as condições de arrependimento.",
      ],
      [
        "Quanto custa o frete e quando chega?",
        "Envie o CEP pelo WhatsApp junto com as peças da sacola. A equipe informa o custo e a previsão de entrega antes da confirmação.",
      ],
      [
        "Como acompanhar a entrega?",
        "Informe a referência da compra à equipe de pedidos. Se houver rastreamento, você receberá o código da transportadora.",
      ],
      [
        "Como peço uma troca ou devolução?",
        "Fale pelo canal da compra ou pelo e-mail de atendimento. Em compras online, você pode comunicar o arrependimento em até 7 dias corridos após receber a peça. Consulte a página de trocas para ver como devolver.",
      ],
    ],
    ask: "Tenho uma dúvida sobre a coleção.",
  },
  "nossa-historia": {
    title: "Nossa história",
    intro:
      "Conheça a Fer, a menina que sonhava em criar roupas, e a história por trás do nome e do beija-flor da FERG.",
    blocks: [
      [
        "Quatro letras. Uma história.",
        "Fernanda juntou as três letras do seu apelido à inicial do sobrenome. Assim, a Fer deu nome à FERG.",
      ],
      [
        "Por que o beija-flor?",
        "Pequeno e cheio de energia, o beija-flor representa a leveza, a liberdade e o movimento que a Fer queria levar para as roupas.",
      ],
      [
        "Para todas as versões de você.",
        "Tem dia de treino, de trabalho, de encontros. Tem dia de pausa. A FERG nasceu para acompanhar essas mudanças de ritmo e deixar você livre para escolher o que vestir.",
      ],
    ],
    ask: "Quero conhecer a coleção.",
  },
  privacidade: {
    title: "Política de privacidade",
    intro:
      "Saiba o que fica no seu navegador, quais informações chegam à FERG e como falar com a gente sobre seus dados.",
    blocks: [
      [
        "Dados no navegador",
        "A sacola guarda neste navegador a identificação das peças, as cores, os tamanhos e as quantidades. Durante a sessão, a loja também pode lembrar o último produto visitado, os filtros e o tamanho escolhido. Você pode remover itens da sacola ou limpar os dados do site nas configurações do navegador.",
      ],
      [
        "Contato e pedidos",
        "Ao tocar no botão do WhatsApp, a seleção e o subtotal são incluídos no link que abre o aplicativo. Você pode revisar a mensagem antes de enviá-la à equipe. WhatsApp e Instagram têm políticas de privacidade próprias.",
      ],
      [
        "Como usamos as informações",
        "Podemos usar nome, contato, endereço, histórico do pedido e informações de pagamento e faturamento para atender você, processar a compra, organizar a entrega, emitir documentos fiscais e resolver trocas ou devoluções. A hospedagem pode registrar dados técnicos de acesso, como endereço IP.",
      ],
      [
        "Compartilhamento e conservação",
        "Conforme o serviço, usamos prestadores de hospedagem, e-mail, pagamentos e transporte. O encaminhamento e a gestão de e-mails podem envolver ImprovMX e Gmail. O tratamento pode ser necessário para executar o contrato ou cumprir obrigações legais. Conservamos os dados pelo tempo necessário para essas finalidades e para o exercício de direitos.",
      ],
      [
        "Seus direitos",
        "Você pode pedir confirmação do tratamento, acesso, correção, informações sobre compartilhamento e, quando cabível, eliminação dos dados ou revogação do consentimento. Podemos precisar confirmar sua identidade. Se a solicitação não for resolvida, você pode recorrer à Autoridade Nacional de Proteção de Dados (ANPD).",
      ],
    ],
    ask: "Quero falar sobre meus dados pessoais.",
  },
  termos: {
    title: "Termos de uso e compra",
    intro:
      "Veja como escolher as peças, revisar os valores e confirmar sua compra com a FERG.",
    blocks: [
      [
        "Produtos e disponibilidade",
        "Confira a descrição, as cores e os tamanhos. A iluminação e a tela podem influenciar a percepção de cor. A sacola registra a seleção sem reservar estoque.",
      ],
      [
        "Confirmação pelo WhatsApp",
        "Ao enviar a seleção, você inicia o atendimento. Antes de confirmar, revise com a equipe as peças, as quantidades, a disponibilidade, o endereço, o prazo e a forma de pagamento.",
      ],
      [
        "Preços e pagamento",
        "Os preços são em reais. Itens sob consulta e frete ficam fora do subtotal. A equipe informa o valor final com todos os custos antes da confirmação. A preparação começa após a confirmação do pagamento.",
      ],
      [
        "Correções, cancelamentos e trocas",
        "Avise a equipe assim que identificar um erro. Nas compras online, você pode comunicar a desistência em até 7 dias corridos após receber o produto, sem justificativa e sem custo de devolução. Consulte Trocas e devoluções para conhecer os procedimentos e as garantias.",
      ],
      [
        "Se a oferta não for cumprida",
        "Conforme o caso, você pode exigir o cumprimento da oferta, aceitar um produto equivalente ou cancelar a compra com restituição do valor pago, sem prejuízo dos demais direitos previstos em lei.",
      ],
      [
        "Após a compra",
        "Guarde a confirmação do pedido para acompanhar a entrega ou solicitar atendimento. Alterações futuras destes termos não modificam as condições das compras já concluídas.",
      ],
    ],
    ask: "Tenho uma dúvida sobre as condições de compra.",
  },
};
