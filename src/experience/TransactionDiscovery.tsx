import { useLayoutEffect, useRef, useState } from 'react'
import { locale, pick, type Copy, type Language } from '../content'
import { receiveTitles, sendTitles, transferInstructions } from '../ChapterFive'
import { Calculator } from '../interactions'
import { transferLifecycle } from './transaction-story'

export type TransactionDiscoveryId='receive'|'send'|'journey'|'fees'|'lightning'
export const transactionDiscoveries={
  receive:{label:['Praticar recebimento','Practice receiving'],title:['Receber em uma carteira fictícia','Receive in a fictional wallet'],description:['Explore cada etapa na rede principal. O endereço ilustrativo não pode receber pagamentos.','Explore each step on the main network. The illustrative address cannot receive payments.']},
  send:{label:['Praticar envio','Practice sending'],title:['Preparar um envio fictício','Prepare a fictional send'],description:['Revise o destino, a rede, o valor e a taxa. Nenhum pagamento será enviado.','Review destination, network, amount and fee. No payment will be sent.']},
  journey:{label:['Acompanhar o registro','Follow the record'],title:['Da assinatura à confirmação','From signature to confirmation'],description:['A placa representa dados de uma transação fictícia. Selecione uma etapa para acompanhá-la.','The plate represents fictional transaction data. Select a stage to follow it.']},
  fees:{label:['Estimar uma taxa fictícia','Estimate a fictional fee'],title:['Quanto espaço a transação usa?','How much space does a transaction use?'],description:['Teste um tamanho fixo de 140 vB. As taxas são ilustrativas e não preveem quando um bloco será encontrado.','Try a fixed size of 140 vB. The rates are illustrative and cannot predict when a block will be found.']},
  lightning:{label:['Comparar os caminhos','Compare payment paths'],title:['Rede principal ou Lightning?','Main network or Lightning?'],description:['Compare o espaço em blocos com pagamentos roteados entre canais.','Compare block space with payments routed through channels.']},
} satisfies Record<TransactionDiscoveryId,{label:Copy;title:Copy;description:Copy}>

const paths:{label:Copy;body:Copy}[]=[
  {label:['Rede principal','Main network'],body:['Use um endereço on-chain válido no mesmo ambiente de rede. A transação disputa espaço em bloco, e a espera e as taxas podem variar.','Use a valid on-chain address on the matching network. The transaction competes for block space, and waiting times and fees can vary.']},
  {label:['Lightning','Lightning'],body:['Use um pedido de pagamento Lightning compatível. Os canais precisam de liquidez na direção certa. A rota pode falhar e podem existir custos de roteamento e de abertura ou fechamento de canais.','Use a compatible Lightning payment request. Channels need liquidity in the right direction. Routing can fail, and routing or channel opening and closing charges can apply.']},
]

function TransferReview({id,lang}:{id:'receive'|'send';lang:Language}){
  const [correct,setCorrect]=useState<boolean|null>(null)
  const feedback=useRef<HTMLDivElement>(null)
  const t=(copy:Copy)=>pick(lang,copy)
  useLayoutEffect(()=>{
    const status=feedback.current
    const dialog=status?.closest('dialog')
    if(correct===null||!status||!dialog)return
    const overflow=status.getBoundingClientRect().bottom-dialog.getBoundingClientRect().bottom+14
    if(overflow>0)dialog.scrollTop+=overflow
  },[correct])
  return <div className="discovery-paper">
    <h3>{t(['Confira o método','Check the method'])}</h3>
    <p>{id==='receive'?t(['Você escolheu receber na rede principal. Qual informação deve compartilhar?','You chose to receive on the main network. What should you share?']):
      t(['O destino fictício informa que quer receber na rede principal. Qual método você pode revisar antes de autorizar?','The fictional recipient asked to receive on the main network. Which method can you review before authorizing?'])}</p>
    <div className="discovery-choices" role="group" aria-label={t(['Verificar compatibilidade','Check compatibility'])}>
      <button type="button" aria-pressed={correct===true} onClick={()=>setCorrect(true)}>{t(['Endereço da rede principal','Main-network address'])}</button>
      <button type="button" aria-pressed={correct===false} onClick={()=>setCorrect(false)}>{t(['Pedido Lightning','Lightning request'])}</button>
    </div>
    <div ref={feedback} aria-live="polite">{correct!==null&&<p>{correct?t(['✓ Método compatível. Confira também o endereço inteiro e o valor.','✓ Compatible method. Also check the full address and amount.']):
      t(['Revise o método. Um pedido Lightning não serve como endereço da rede principal.','Review the method. A Lightning request cannot be used as a main-network address.'])}</p>}</div>
  </div>
}

export function TransactionDiscovery({id,lang,onState}:{id:TransactionDiscoveryId;lang:Language;onState:(value:number)=>void}){
  const [selected,setSelected]=useState(0)
  const t=(copy:Copy)=>pick(lang,copy)
  if(id==='fees')return <Calculator lang={lang} fee embedded onRateChange={onState}/>
  const transfer=id==='receive'||id==='send'
  const instructions=transfer?transferInstructions(lang,id):[]
  const stages=transfer?(id==='receive'?receiveTitles:sendTitles).map((label,index)=>({label,body:instructions[index]})):
    (id==='journey'?transferLifecycle:paths).map(({label,body})=>({label,body:t(body)}))
  return <>
    <div className="discovery-choices" role="group" aria-label={t(transactionDiscoveries[id].title)}>
      {stages.map(({label},index)=><button type="button" key={label[0]} aria-pressed={selected===index}
        onClick={()=>{setSelected(index);onState(index)}}>{t(label)}</button>)}
    </div>
    <div className="discovery-paper" aria-live="polite" aria-atomic="true">
      <h3>{t(stages[selected].label)}</h3>
      <p>{stages[selected].body}</p>
      {transfer&&selected>=2&&<p><strong>{t(['Amostra fictícia','Fictional example'])}</strong> · <code>{t(['DESTINO-ILUSTRATIVO','ILLUSTRATIVE-DESTINATION'])}</code>{id==='send'&&<> · {new Intl.NumberFormat(locale(lang)).format(1000)} sats</>}</p>}
    </div>
    {transfer&&selected===stages.length-1&&<TransferReview id={id} lang={lang}/>}
    {id==='lightning'&&<p><a href="https://help.bitkit.to/hc/help-center/articles/1702656162-how-do-i-manage-my-spending-balance">{t(['Ajuda oficial da Bitkit','Official Bitkit help'])}</a></p>}
  </>
}
