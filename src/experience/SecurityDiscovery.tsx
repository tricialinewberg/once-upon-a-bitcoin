import { useState } from 'react'
import { faqEntries, pick, securityHabits, type Copy, type Language } from '../content'
import { Checklist } from '../interactions'
import type { SecurityId } from './security-story'

export const securityDiscoveries={
  message:{label:['Examinar o recado','Inspect the message'],title:['Um contato desconhecido','An unknown contact'],description:['Exemplo fictício. Um suposto atendente pede sua frase de recuperação para resolver um problema urgente.','Fictional example. A supposed support agent asks for your recovery phrase to fix an urgent issue.']},
  sources:{label:['Verificar a origem','Check the source'],title:['Um anúncio suspeito','A suspicious ad'],description:['Exemplo fictício. Um anúncio promete dobrar o valor enviado e aponta para um suposto aplicativo oficial.','Fictional example. An ad promises to double what you send and points to a supposedly official app.']},
  verification:{label:['Revisar o pedido','Review the request'],title:['Uma diferença no pedido','A mismatch in the request'],description:['Exemplo fictício. A pessoa combinou rede principal, mas o pedido recebido indica Lightning e um valor diferente.','Fictional example. The person agreed to use mainnet, but the request says Lightning and shows a different amount.']},
  habits:{label:['Examinar os cuidados','Inspect the safety habits'],title:['Sete pequenos cuidados','Seven small safety habits'],description:['Abra um cuidado para entender por que ele importa.','Open a habit to see why it matters.']},
  review:{label:['Revisar meu aprendizado','Review my learning'],title:['O que você já consegue explicar?','What could you explain now?'],description:['Marque os conceitos que você compreende. Esta reflexão pessoal é opcional e não garante preparo ou segurança.','Mark the concepts you understand. This personal reflection is optional and provides no guarantee of readiness or security.']},
} satisfies Record<SecurityId,{label:Copy;title:Copy;description:Copy}>

export const faqObjects=['coin','sources','wallet','incident','backup','labels','message','scale','send','keys','review'] as const

export function RelatedQuestion({id,lang}:{id:string;lang:Language}){
  const index=faqObjects.findIndex(object=>object===id)
  const entry=index<0?null:faqEntries(lang)[index]
  if(!entry)return null
  return <details className="discovery-details discovery-faq" data-faq={index+1}>
    <summary>{entry.question}</summary><p>{entry.answer}</p>
  </details>
}

const cases:Record<'message'|'sources'|'verification',{safe:number;choices:{label:Copy;reason:Copy}[]}>={
  message:{safe:1,choices:[
    {label:['Compartilhar as palavras','Share the words'],reason:['Quem recebe as palavras pode recuperar o acesso à carteira. Proteja também sua chave privada.','Anyone receiving the words may be able to restore access to the wallet. Protect your private key as well.']},
    {label:['Encerrar e buscar suporte oficial','End contact and find official support'],reason:['Você interrompe a pressão e consulta um canal que verificou por conta própria. Suporte legítimo não precisa das palavras.','You step away from the pressure and consult a channel you verified independently. Legitimate support does not need the words.']},
    {label:['Enviar só algumas palavras','Send only a few words'],reason:['Até uma parte da frase é informação privada. Não envie nenhuma palavra.','Even part of the phrase is private information. Do not share any words.']},
  ]},
  sources:{safe:1,choices:[
    {label:['Confiar no primeiro resultado','Trust the first result'],reason:['A posição na busca não comprova a origem. Confira o endereço e o desenvolvedor por uma fonte oficial e independente.','Search ranking does not establish authenticity. Check the site and publisher through an independent official source.']},
    {label:['Verificar pela fonte oficial','Verify through the official source'],reason:['Você separa a mensagem da fonte confiável e evita pagar com base em uma promessa de lucro.','You separate the message from the trusted source and avoid paying based on a profit promise.']},
    {label:['Enviar um valor para testar a promessa','Send money to test the promise'],reason:['Mesmo um valor pequeno pode ser perdido. Pedir pagamento antecipado para devolver o dobro é um sinal de alerta.','Even a small payment can be lost. Requesting an upfront payment to return double is a warning sign.']},
  ]},
  verification:{safe:0,choices:[
    {label:['Pausar e confirmar por outro canal','Pause and confirm through another channel'],reason:['Você dá tempo para confirmar a pessoa, o endereço completo, a rede, o método, o valor e a taxa antes de autorizar.','You make time to verify the person, full address, network, method, amount and fee before authorizing.']},
    {label:['Prosseguir apesar da divergência','Continue despite the mismatch'],reason:['Rede e valor divergentes pedem verificação. Pare e fale com o destinatário por um canal conhecido.','A network and amount mismatch calls for verification. Stop and contact the recipient through a familiar channel.']},
  ]},
}

export function SecurityDiscovery({id,lang,onState}:{id:SecurityId;lang:Language;onState:(value:number)=>void}){
  const [choice,setChoice]=useState<number|null>(null)
  const t=(copy:Copy)=>pick(lang,copy)
  if(id==='review')return <Checklist lang={lang} embedded/>
  if(id==='habits')return <div className="discovery-habits">{securityHabits(lang).rows.map(([habit,reason])=>
    <details key={habit} className="discovery-details"><summary>{habit}</summary><p>{reason}</p></details>)}</div>
  const scenario=cases[id]
  const safe=choice===scenario.safe
  return <>
    <div className="discovery-choices" role="group" aria-label={t(['Sua decisão fictícia','Your fictional decision'])}>
      {scenario.choices.map(({label},index)=><button key={label[0]} type="button" aria-pressed={choice===index}
        onClick={()=>{setChoice(index);onState(scenario.safe===index?1:2)}}>{t(label)}</button>)}
    </div>
    <div aria-live="polite" aria-atomic="true">{choice!==null&&<div className="discovery-paper" data-outcome={safe?'safe':'caution'}>
      <h3>{safe?t(['✓ Escolha segura','✓ Safe choice']):t(['Revise esta escolha','Review this choice'])}</h3><p>{t(scenario.choices[choice].reason)}</p>
    </div>}</div>
  </>
}
