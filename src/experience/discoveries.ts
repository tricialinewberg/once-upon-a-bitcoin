import type { Copy } from '../content'
import { historyStart, historyStep } from './history-story'
import { practicalPosition, practicalStep } from './practice-story'
import { walletPosition, walletStart, walletStep } from './wallet-story'
import { walletDiscoveries, type WalletDiscoveryId } from './WalletDiscovery'
import { transactionDiscoveries, type TransactionDiscoveryId } from './TransactionDiscovery'
import { transactionPosition, transactionStart, transactionStep, transactionStory } from './transaction-story'
import { securityDiscoveries } from './SecurityDiscovery'
import { securityEnd, securityPosition, securityStart, securityStep, securityStory, type SecurityId } from './security-story'

export type DiscoveryId = 'receipts' | 'archive' | 'ledger' | 'issuance' | 'coin' | 'scale' | 'keys' | WalletDiscoveryId | TransactionDiscoveryId | SecurityId

export const discoveries = {
  ...walletDiscoveries,
  ...transactionDiscoveries,
  ...securityDiscoveries,
  receipts: {
    label:['Comparar recibos','Compare receipts'],
    title:['Duas formas de pagar','Two ways to pay'],
    description:['O mesmo balcão, duas formas de movimentar valor. Compare o que muda em cada recibo.','One counter, two ways of moving value. Compare what changes on each receipt.'],
  },
  archive: {
    label:['Examinar o whitepaper','Inspect the white paper'],
    title:['O documento de 2008','The 2008 paper'],
    description:['Comece pelo documento de Satoshi Nakamoto. Os registros complementam a história que você percorre ao rolar.','Start with Satoshi Nakamoto’s paper. These records complement the story you explore by scrolling.'],
  },
  ledger: {
    label:['Examinar o registro','Inspect the ledger'],
    title:['Quem confere o registro?','Who checks the ledger?'],
    description:['Um registro fictício mostra o que os computadores podem conferir por conta própria.','A fictional record shows what computers can check for themselves.'],
  },
  issuance: {
    label:['Conferir blocos e emissão','Inspect blocks and issuance'],
    title:['Do bloco à emissão','From block to issuance'],
    description:['Explore uma proposta fictícia e compare a nova emissão antes e depois do halving.','Explore a fictional proposal and compare new issuance before and after a halving.'],
  },
  coin: {
    label:['Converter satoshis','Convert satoshis'],
    title:['Partes de um bitcoin','Parts of one bitcoin'],
    description:['Explore a unidade em pequenas quantidades.','Explore the unit in small amounts.'],
  },
  scale: {
    label:['Comparar preço e rede','Compare price and network'],
    title:['O mercado e o registro','The market and the record'],
    description:['Comparação ilustrativa, sem cotações ou previsões.','Illustrative comparison with no quotes or forecasts.'],
  },
  keys: {
    label:['Comparar o controle','Compare control'],
    title:['Quem autoriza?','Who authorizes?'],
    description:['Compare quem controla as chaves e o que acontece quando uma corretora bloqueia saques.','Compare who holds the keys and what happens when an exchange freezes withdrawals.'],
  },
} satisfies Record<DiscoveryId,{label:Copy;title:Copy;description:Copy}>

export function discoveryAt(progress:number): DiscoveryId|null {
  if(progress>=securityEnd)return null
  if(progress>=historyStart+.014 && progress<=historyStart+historyStep-.012)return 'archive'
  if(progress>=securityStart){
    const index=Math.min(securityStory.length-1,Math.floor((progress-securityStart)/securityStep))
    const local=progress-securityPosition(index)
    return local>.029&&(local<.118||index===securityStory.length-1)?securityStory[index].id:null
  }
  if(progress>=transactionStart){
    const index=Math.floor((progress-transactionStart)/transactionStep)
    const local=progress-transactionPosition(index)
    return local>.028&&local<.113?(transactionStory[index]?.id as TransactionDiscoveryId)??null:null
  }
  if(progress>=walletStart){
    const index=Math.floor((progress-walletStart)/walletStep)
    const local=progress-walletPosition(index)
    const ids: WalletDiscoveryId[]=['wallet','labels','backup','materials','incident','setup']
    return local>.022&&local<.104?ids[index]??null:null
  }
  const index=Math.floor((progress-practicalPosition(0))/practicalStep)
  const local=progress-practicalPosition(index)
  const ids: (DiscoveryId|null)[]=['receipts','ledger','issuance','coin','scale',null,'keys']
  return local>.012&&local<.089?ids[index]??null:null
}
