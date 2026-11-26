import type { Copy } from '../content'

export const scenes: {title:Copy; section:Copy; description:Copy; narration:Copy[]}[] = [
  {
    title:['Era uma vez...','Once upon a time...'],
    section:['Prólogo','Prologue'],
    description:['Um livro de capa marrom guarda uma pequena praça de mercado entre suas páginas.','A leather-bound book holds a small market square between its pages.'],
    narration:[
      ['Era uma vez... Antes de abrir este livro, pense em algo que você levaria a um mercado. Talvez pão, um cesto de maçãs ou um rolo de tecido.',
       'Once upon a time... Before you open this book, think of something you would take to a market. Perhaps bread, a basket of apples, or a roll of cloth.'],
      ['Para descobrir como as pessoas trocam valor, vamos começar com duas bancas e uma pergunta: o que acontece quando cada pessoa quer algo diferente?',
       'To see how people exchange value, let us start with two stalls and one question. What happens when each person wants something different?'],
    ],
  },
  {
    title:['O mercado das trocas','The market of exchanges'],
    section:['Cena 01 · As origens do dinheiro','Scene 01 · The origins of money'],
    description:['Na página esquerda, uma banca tem pães e frutas. Na direita, outra oferece tecido e recipientes. Um caminho liga as duas bancas.','The left page holds a stall with bread and fruit. Across the path, another stall offers cloth and vessels.'],
    narration:[
      ['Imagine que você trouxe pão e precisa de tecido. Uma troca direta funciona se a pessoa com tecido também quiser pão.',
       'Imagine that you brought bread and need cloth. A direct exchange works if the person with cloth also wants bread.'],
      ['Se ela quiser um recipiente em vez de pão, vocês precisam encontrar outra troca ou combinar outra forma de pagamento.',
       'If they want a vessel instead of bread, you need to find another trade or agree on another way to pay.'],
      ['Em diferentes lugares e épocas, crédito, presentes, trocas diretas e vários tipos de dinheiro coexistiram. Usar algo aceito por mais pessoas pode facilitar uma troca, mesmo quando cada pessoa precisa de algo diferente.',
       'In different places and periods, credit, gifts, direct exchange, and different kinds of money coexisted. Using something that more people accept can make an exchange easier even when each person needs something different.'],
    ],
  },
  {
    title:['Dois recibos','Two receipts'],
    section:['Balcão de pagamentos','Payment counter'],
    description:['Além do arco do mercado, há dois recibos num balcão de madeira.','Past the market arch, two receipts sit on a wooden counter.'],
    narration:[
      ['No balcão, o Pix movimenta reais entre contas. Bitcoin é dinheiro digital com unidade e rede próprias, sem um banco central ou uma empresa responsável por tudo.',
       'At the counter, Pix moves Brazilian reais between accounts. Bitcoin is digital money with its own unit and network, without a central bank or a single company in charge.'],
      ['As duas redes podem funcionar de madrugada. O preço do bitcoin pode oscilar, transferências podem ter taxas e proteger o acesso à sua carteira é sua responsabilidade.',
       'Both networks can operate late at night. Bitcoin’s price can fluctuate, transfers can involve fees, and protecting access to your wallet is your responsibility.'],
    ],
  },
  {
    title:['A folha e o primeiro bloco','The page and the first block'],
    section:['Arquivo do mercado','Market archive'],
    description:['Páginas datadas descansam ao lado de um livro de registros.','Dated pages rest beside a record book.'],
    narration:[
      ['Uma folha de 2008 propõe pagamentos eletrônicos verificáveis entre pessoas. Em 3 de janeiro de 2009, o bloco gênese abre o registro público. Criptografia, computadores independentes e prova de trabalho sustentam a verificação sem uma autoridade central.',
       'A page dated 2008 proposes verifiable electronic payments between people. On January 3, 2009, the genesis block opens the public record. Cryptography, independent computers and proof of work support verification without a central authority.'],
      ['Em 2022, plataformas como a FTX sofreram perdas e bloqueios de saque enquanto a rede continuou funcionando. Bitcoin faz parte das criptomoedas e tem regras, rede e história próprias. Outros criptoativos podem ter diferentes objetivos, emissão e segurança.',
       'In 2022, platforms such as FTX saw losses and frozen withdrawals while the network kept running. Bitcoin is a cryptocurrency with its own rules, network and history. Other cryptoassets can differ in purpose, issuance and security.'],
    ],
  },
  {
    title:['O livro que passa de mão em mão','The book passed from hand to hand'],
    section:['Registro compartilhado','Shared ledger'],
    description:['Um livro aberto no último balcão representa o registro compartilhado.','An open book at the last counter represents the shared ledger.'],
    narration:[
      ['Nós independentes compartilham dados e conferem as regras. Mineradores usam computação e energia para propor blocos. Quando os nós verificam um bloco válido, ele pode se ligar ao registro público. Esse histórico ajuda a evitar gasto duplo.',
       'Independent nodes share data and check the rules. Miners use computing power and energy to propose blocks. When nodes verify a valid block, it can link to the public record. That history helps prevent double spending.'],
      ['O bitcoin fica registrado na rede. A carteira gerencia as chaves, que permitem movimentar bitcoin sob seu controle inclusive entre países, sem autorização de um banco ou corretora. A rede não exige identificação pessoal, mas serviços de compra podem exigir e os registros da rede principal são públicos e rastreáveis.',
       'Bitcoin is recorded on the network. Your wallet manages the keys, which let you move bitcoin you control across borders without bank or exchange authorization. The network does not require personal identification, but buying services may require it and mainnet records are public and traceable.'],
      ['Se o aparelho quebrar, um backup completo e uma carteira compatível podem restaurar seu acesso.',
       'If the device breaks, a complete backup and a compatible wallet may restore your access.'],
    ],
  },
]
