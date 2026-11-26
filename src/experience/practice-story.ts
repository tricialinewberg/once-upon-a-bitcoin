import type { Copy } from '../content'

export const practical: {id:string;title:Copy;lines:Copy[]}[] = [
  {id:'receipts',title:['Duas redes, duas unidades','Two networks, two units'],lines:[
    ['Talvez você esteja se perguntando: como tudo isso funciona? E como eu poderia usar essa tecnologia?', 'You may be wondering how it all works and how you could use it.'],
    ['Antes de criar sua primeira carteira, há algumas coisas para compreender. Vamos descobri-las juntos?', 'Before creating your first wallet, there are a few things worth understanding. Let’s discover them together.'],
    ['Bitcoin é dinheiro digital para enviar, receber e guardar valor. Pix transfere reais entre contas. Bitcoin tem unidade, rede e regras próprias. Outros criptoativos podem ter objetivos, emissão e segurança diferentes.', 'Bitcoin is digital money you can send, receive and hold. Pix transfers Brazilian reais between accounts. Bitcoin has its own unit, network and rules. Other cryptoassets can differ in purpose, issuance and security.'],
  ]},
  {id:'ledger',title:['Uma rede de pares','A network of peers'],lines:[
    ['Siga o registro entre computadores. Nós independentes compartilham dados diretamente e verificam as mesmas regras. Nenhum banco central ou empresa controla a rede inteira.', 'Follow the record between computers. Independent nodes share data peer to peer and check the same rules. No central bank or company controls the whole network.'],
    ['Os nós verificam se quem enviou tem autorização e se a mesma saída já foi gasta. Transações confirmadas entram em blocos ligados que compõem um registro público.', 'Nodes check that the sender has authorization and that the same output hasn’t already been spent. Confirmed transactions go into linked blocks that form a public record.'],
  ]},
  {id:'issuance',title:['Do trabalho ao bloco','From work to block'],lines:[
    ['Mineradores usam computação e energia para encontrar uma prova de trabalho e propor um bloco. Cada nó verifica a proposta por conta própria. Um bloco inválido é rejeitado mesmo que tenha prova de trabalho.', 'Miners use computing power and energy to find proof of work and propose a block. Each node checks the proposal independently. An invalid block is rejected even if it has proof of work.'],
    ['As regras permitem emitir novos bitcoins por bloco até um limite aproximado de 21 milhões. A cada 210.000 blocos, cerca de quatro anos, a nova emissão por bloco cai pela metade. É o halving que vimos na história.', 'The rules allow newly issued bitcoin per block up to an approximate limit of 21 million. Every 210,000 blocks, roughly four years, that new issuance per block halves. This is the halving we saw in the story.'],
  ]},
  {id:'coin',title:['Partes de um bitcoin','Parts of a bitcoin'],lines:[
    ['Um bitcoin tem 100 milhões de satoshis, como uma unidade que se divide em partes muito menores. Você pode usar uma fração. Os mínimos dependem do serviço e das taxas.', 'One bitcoin is divided into 100 million satoshis. You can use a fraction, much as you use cents. Minimum amounts depend on the service and fees.'],
  ]},
  {id:'scale',title:['Preço e rede','Price and network'],lines:[
    ['O preço pode mudar rapidamente com oferta, procura, economia e expectativas. Uma queda de preço não implica falha na rede. Mesmo com oferta limitada, o preço pode cair por muito tempo.', 'Supply, demand, the economy and expectations can move the price quickly. A price drop does not imply a network failure. Prices can fall for a long time even with limited supply.'],
    ['HODL é um termo da comunidade para guardar bitcoin por longo prazo. Tempo e histórico não garantem recuperação. Entenda o que compra, conheça os riscos, separe o dinheiro de despesas essenciais, evite medo, pressão ou euforia e desconfie de lucro garantido.', 'HODL is a community term for holding bitcoin long term. Time and price history guarantee no recovery. Understand what you buy and its risks, keep essential-expense money separate, avoid acting on fear, pressure or excitement, and reject guaranteed returns.'],
  ]},
  {id:'community',title:['Uma rede sem fronteiras','A network across borders'],lines:[
    ['Pessoas em diferentes lugares mantêm nós, mineram, desenvolvem carteiras e compartilham conhecimento. Para usar a rede, você precisa de acesso à tecnologia, mas ela não exige uma conta bancária local.', 'People in different places run nodes, mine, build wallets and share knowledge. You need access to the technology to use the network, but the network does not require a local bank account.'],
    ['Com as próprias chaves, você pode autorizar pagamentos, inclusive entre países. A rede não pede nome, documento ou endereço pessoal. Serviços de compra podem pedir identificação e os registros na rede principal são públicos e rastreáveis.', 'With your own keys, you can authorize payments, including across borders. The network does not ask for your name, ID or home address. Buying services may require identification, and mainnet records are public and traceable.'],
  ]},
  {id:'keys',title:['Quem controla as chaves?','Who controls the keys?'],lines:[
    ['Uma corretora pode ajudar a comprar ou vender, mas guarda as chaves e autoriza saques. Invasões, falência, bloqueios e perda de acesso à conta são riscos. Proteja a conta se usar esse serviço.', 'An exchange can help with buying or selling, but it holds the keys and authorizes withdrawals. Hacks, failure, freezes and losing access to your account are risks. Protect the account if you use a service.'],
    ['Na autocustódia você autoriza. Um bloqueio da corretora não impede movimentações já sob seu controle. A carteira gerencia chaves, enquanto o bitcoin permanece registrado na rede. Você cuida das chaves, do backup, dos golpes e da revisão das transações.', 'In self-custody, you authorize transactions. An exchange freeze cannot stop you moving bitcoin you already control. Your wallet manages keys, while bitcoin remains recorded on the network. You protect your keys and backup, watch for scams and review transactions.'],
    ['Se o aparelho falhar, um backup completo e uma carteira compatível podem restaurar o acesso. O próximo passo é entender sua primeira carteira. Você pode aprender e praticar sem comprar bitcoin.', 'If the device fails, a complete backup and a compatible wallet may restore access. The next step is understanding your first wallet. You can learn and practice without buying bitcoin.'],
  ]},
]

export const practicalStart = 1
export const practicalStep = .12
export const experienceEnd = practicalStart + practical.length * practicalStep
export const practicalPosition = (index:number) => practicalStart + index * practicalStep
