import type { Copy } from '../content'

export const marketEnd = .75
export type DiscoveryId = 'receipts' | 'archive' | 'ledger'

export const discoveries = {
  receipts: {
    from:.858,to:.904,
    label:['Comparar recibos','Compare receipts'],
    title:['Duas formas de pagar','Two ways to pay'],
    description:['O mesmo balcão, duas formas de movimentar valor. Compare o que muda em cada recibo.','One counter, two ways of moving value. Compare what changes on each receipt.'],
  },
  archive: {
    from:.906,to:.953,
    label:['Abrir o arquivo','Open the archive'],
    title:['O arquivo da praça','The market archive'],
    description:['Folheie os registros para ver como a rede começou e como sua história avançou.','Browse the records to see how the network began and how its history unfolded.'],
  },
  ledger: {
    from:.955,to:1,
    label:['Examinar o registro','Inspect the ledger'],
    title:['Quem confere o registro?','Who checks the ledger?'],
    description:['Um registro fictício mostra o que os computadores podem conferir por conta própria.','A fictional record shows what computers can check for themselves.'],
  },
} satisfies Record<DiscoveryId,{from:number;to:number;label:Copy;title:Copy;description:Copy}>

export function discoveryAt(progress:number): DiscoveryId|null {
  return (Object.keys(discoveries) as DiscoveryId[]).find(id=>{
    const {from,to}=discoveries[id]
    return progress>=from && progress<=to
  }) ?? null
}
