import type { Copy } from '../content'
import { historyStart, historyStep } from './history-story'

export type DiscoveryId = 'receipts' | 'archive' | 'ledger'

export const discoveries = {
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
} satisfies Record<DiscoveryId,{label:Copy;title:Copy;description:Copy}>

export function discoveryAt(progress:number): DiscoveryId|null {
  return progress>=historyStart+.014 && progress<=historyStart+historyStep-.012?'archive':null
}
