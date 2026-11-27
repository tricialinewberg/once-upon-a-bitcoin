import type { Copy } from '../content'
import { journeyEnd } from './wallet-story'

export const transactionStart=journeyEnd
export const transactionStep=.14
export const transactionStory: {id:string;title:Copy;lines:Copy[]}[]=[
  {id:'receive',title:['Um endereço para receber','An address to receive'],lines:[
    ['Agora que você entende como a carteira funciona e por que proteger as chaves importa, chegou o momento de descobrir como receber e enviar bitcoin. Vamos experimentar?', 'Now that you know how a wallet works and why protecting its keys matters, let’s explore how to receive and send bitcoin. Ready to try?'],
    ['Na carteira, escolha receber e selecione a rede principal. Compartilhe o endereço ou o QR correspondente com quem vai pagar. Confira o endereço e a rede e acompanhe a confirmação. Para receber, ninguém precisa das suas chaves ou palavras.', 'In your wallet, choose receive and select the main Bitcoin network. Share the matching address or QR with the payer. Check the address and network, then follow the confirmation. Receiving never requires sharing your keys or words.'],
    ['Quando possível, use um novo endereço por recebimento. Reutilizar um endereço facilita ligar pagamentos no registro público. Você pode receber de outra pessoa, por um serviço prestado ou de um serviço de compra. Antes de sacar, confira a rede e os custos.', 'When possible, use a fresh address for each payment. Reusing an address makes payments easier to link in the public record. You can receive from another person, for work, or from a buying service. Before withdrawing, check the network and costs.'],
  ]},
  {id:'send',title:['Revisar antes de autorizar','Review before you authorize'],lines:[
    ['Na opção de enviar, indique destino e valor e confira a taxa. Compare o endereço inteiro com a fonte confiável e confirme a rede, o método de pagamento e o valor. Autorize apenas quando os dados estiverem corretos.', 'In the send flow, set the destination and amount, then check the fee. Compare the entire address with a trusted source and confirm the network, payment method and amount. Authorize only when the details are correct.'],
    ['Uma transferência pequena pode ajudar a testar o caminho antes de um valor maior, se as taxas fizerem sentido. Depois de confirmada, a transação não tem estorno como alguns pagamentos bancários. Um destinatário incorreto pode tornar a perda irreversível.', 'A small transfer can help test the route before a larger one if the fees make sense. Once confirmed, a transaction has no chargeback like some bank payments. A wrong destination can make the loss irreversible.'],
  ]},
  {id:'journey',title:['O caminho de um registro','The path of a record'],lines:[
    ['A carteira prepara os dados e, após sua autorização, assina com a chave privada. A assinatura viaja com a transação, mas a chave fica protegida. O que atravessa esta maquete são dados, não moedas.', 'The wallet prepares the data and signs with the private key after you authorize it. The signature travels with the transaction, while the key stays protected. What moves across this model is data.'],
    ['A transação é transmitida de par a par. Nós independentes conferem as regras e podem retransmiti-la. Uma transação válida pode aguardar em filas locais, sem depender da aprovação de um computador central.', 'The transaction is broadcast peer to peer. Independent nodes check the rules and can relay it. A valid transaction can wait in local queues, with no single computer in charge of approval.'],
    ['Um minerador pode incluir a transação em um bloco candidato. Quando a rede aceita o bloco na sua cadeia, a transação tem a primeira confirmação. Blocos posteriores acrescentam confirmações.', 'A miner can include the transaction in a candidate block. When the network accepts the block into its chain, the transaction has its first confirmation. Later blocks add confirmations.'],
  ]},
  {id:'fees',title:['Espaço, procura e taxas','Space, demand and fees'],lines:[
    ['O espaço em bloco é limitado. Quando mais transações competem por ele, as taxas podem subir. Uma estimativa multiplica o tamanho virtual em vB pela taxa em sat/vB. O valor enviado, por si só, não determina o tamanho.', 'Block space is limited. When more transactions compete for it, fees can rise. An estimate multiplies virtual size in vB by the rate in sat/vB. The amount being sent does not determine the size on its own.'],
    ['Muitas carteiras sugerem uma taxa. Revise a estimativa antes de autorizar. Cerca de dez minutos por bloco é uma média, sem prazo para sua transação. Demanda, taxa e outros fatores influenciam a espera.', 'Many wallets suggest a fee. Review the estimate before authorizing. Roughly ten minutes per block is an average. Demand, fee rate and other factors affect how long a transaction may wait.'],
  ]},
  {id:'lightning',title:['Duas formas de pagar','Two ways to pay'],lines:[
    ['Na rede principal, transferências são registradas em blocos. Na Lightning, canais ancorados na rede principal permitem atualizar saldos e encaminhar pagamentos fora dos blocos. Use um endereço on-chain ou um pedido Lightning compatível com o método escolhido.', 'On the main network, transfers are recorded in blocks. Lightning channels anchored to the main network can update balances and route payments off-chain. Use an on-chain address or a Lightning payment request that matches your method.'],
    ['Lightning pode ser rápida, mas precisa de rota e liquidez suficientes na direção certa. Podem existir taxas de roteamento e custos na abertura ou no fechamento de canais. Na Bitkit, Savings é rede principal e Spending usa Lightning. Consulte o suporte oficial para detalhes de backup.', 'Lightning can be fast, but it needs a route and enough liquidity in the right direction. Routing fees and channel opening or closing costs can apply. In Bitkit, Savings is on-chain and Spending uses Lightning. Consult its official help for backup details.'],
    ['Agora você conhece o caminho de um pagamento. Antes de usar uma carteira no mundo real, falta uma habilidade: reconhecer situações que pedem pausa e verificação. Esse é o próximo passo da jornada.', 'You now know how a payment travels. Before using a wallet in the real world, there is one more skill to learn: spotting when to pause and verify. That is the next step in the journey.'],
  ]},
]

export const transactionPosition=(index:number)=>transactionStart+index*transactionStep
export const motionEnd=transactionPosition(transactionStory.length)

export const transferLifecycle: {label:Copy;body:Copy}[]=[
  {label:['Preparar','Prepare'],body:['A carteira reúne destino, valor, taxa e dados da transação fictícia.','The wallet assembles the destination, amount, fee and fictional transaction data.']},
  {label:['Assinar','Sign'],body:['Após a autorização, a carteira assina. A chave privada não é transmitida.','After authorization, the wallet signs. The private key is never broadcast.']},
  {label:['Transmitir','Broadcast'],body:['Os dados seguem de par a par por várias conexões.','Data is relayed peer to peer across multiple connections.']},
  {label:['Verificar','Verify'],body:['Cada nó confere as regras, assinaturas e se as saídas ainda podem ser gastas.','Each node checks the rules, signatures and whether the outputs are still spendable.']},
  {label:['Aguardar','Wait'],body:['Uma transação válida pode esperar em uma fila local até que um minerador a selecione.','A valid transaction may wait in a local pool until a miner selects it.']},
  {label:['Incluir','Include'],body:['Um minerador inclui o registro em um bloco candidato. Os nós ainda verificam o bloco.','A miner includes the record in a candidate block. Nodes still verify the block.']},
  {label:['Confirmar','Confirm'],body:['O bloco aceito pela rede dá a primeira confirmação. Os seguintes acrescentam confirmações.','Inclusion in a block accepted into the chain gives the first confirmation. Later blocks add confirmations.']},
]
