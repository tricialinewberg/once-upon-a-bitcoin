import { useId, useLayoutEffect, useRef, useState } from 'react'
import { milestones } from '../chapter-history'
import { lesson, pick, type Copy, type Language } from '../content'
import { discoveries, type DiscoveryId } from './discoveries'
import { Calculator } from '../interactions'
import { models } from '../CustodyChapters'
import { inline } from '../editorial'
import { WalletDiscovery } from './WalletDiscovery'
import { TransactionDiscovery, transactionDiscoveries, type TransactionDiscoveryId } from './TransactionDiscovery'
import type { WalletDiscoveryId } from './WalletDiscovery'
import { RelatedQuestion, SecurityDiscovery, securityDiscoveries } from './SecurityDiscovery'
import type { SecurityId } from './security-story'

type Localize=(copy:Copy)=>string

function Receipts({lang,t}:{lang:Language;t:Localize}) {
  const [rail,setRail]=useState(0)
  const [heading, , ...cells]=lesson(3,lang).split('\n').filter(line=>line.startsWith('|')).map(line=>line.split('|').slice(1,-1).map(cell=>cell.trim()))
  return <>
    <div className="discovery-choices" role="group" aria-label={t(['Comparar forma de pagamento','Compare payment method'])}>
      {['Pix','Bitcoin'].map((label,i)=><button type="button" key={label} aria-pressed={rail===i} onClick={()=>setRail(i)}>{label}</button>)}
    </div>
    <div className="discovery-paper" aria-live="polite">
      <h3>{heading[rail]}</h3>
      <ul>{cells.map((row,i)=><li key={i}>{row[rail]}</li>)}</ul>
    </div>
    <p>{t(['O Pix e a rede Bitcoin funcionam continuamente. O preço do bitcoin pode oscilar, a transferência pode ter taxa e você precisa proteger o acesso à sua carteira.',
      'Pix and the Bitcoin network run around the clock. Bitcoin’s price can fluctuate, transfers can have fees, and you need to protect access to your wallet.'])}</p>
    <details className="discovery-details">
      <summary>{t(['Comparar lado a lado','Compare side by side'])}</summary>
      <table>
        <caption className="sr-only">{t(['Comparação entre Pix e Bitcoin','Pix and Bitcoin comparison'])}</caption>
        <thead><tr>{heading.map(v=><th scope="col" key={v}>{v}</th>)}</tr></thead>
        <tbody>{cells.map((row,i)=><tr key={i}>{row.map(v=><td key={v}>{v}</td>)}</tr>)}</tbody>
      </table>
    </details>
  </>
}

function Archive({t}:{t:Localize}) {
  const [selected,setSelected]=useState(0)
  const item=milestones[selected]
  return <>
    <div className="discovery-choices discovery-years" role="group" aria-label={t(['Escolher ano','Choose a year'])}>
      {milestones.map(({year},i)=><button type="button" key={year} aria-pressed={selected===i} onClick={()=>setSelected(i)}>{year}</button>)}
    </div>
    <div className="discovery-paper" aria-live="polite" aria-atomic="true">
      <h3>{item.year} · {t(item.title)}</h3>
      <p>{t(item.body)}</p>
    </div>
    <a className="discovery-source" href={item.source[1]} target="_blank" rel="noreferrer">{item.source[0]} <span aria-hidden="true">↗</span></a>
    <details className="discovery-details">
      <summary>{t(['Ver todos os registros','View all records'])}</summary>
      <ol>{milestones.map(event=><li key={event.year}><strong>{event.year} · {t(event.title)}</strong><p>{t(event.body)}</p></li>)}</ol>
    </details>
  </>
}

const entries:{heading:Copy;body:Copy}[]=[
  {heading:['Compartilhar','Share'],body:['Uma carteira fictícia envia um registro aos nós. Eles compartilham dados e verificam as regras de forma independente.','A fictional wallet shares a record with the nodes. They share data and check the rules independently.']},
  {heading:['Propor','Propose'],body:['Mineradores usam computação e energia para propor blocos. Os nós verificam a proposta. Blocos válidos se ligam ao registro público.','Miners use computing power and energy to propose blocks. Nodes check the proposal. Valid blocks link to the public record.']},
  {heading:['Verificar','Verify'],body:['Se a mesma saída já foi gasta, os nós rejeitam uma nova tentativa de gastá-la. Os blocos confirmados ajudam a verificar o histórico.','If an output has already been spent, nodes reject another attempt to spend it. Confirmed blocks help verify the record.']},
]

function Ledger({t,onState}:{t:Localize;onState:(value:number)=>void}) {
  const [selected,setSelected]=useState(0)
  const entry=entries[selected]
  return <>
    <p className="ledger-context">{t(['Simulação simplificada · dois nós verificam separadamente.','Simplified simulation · two nodes check independently.'])}</p>
    <div className="discovery-choices" role="group" aria-label={t(['Etapa do registro fictício','Fictional ledger step'])}>
      {([['Preparar','Prepare'],['Saída disponível','Unspent output'],['Saída já gasta','Spent output']] as Copy[]).map((label,i)=>
        <button type="button" key={i} aria-pressed={selected===i} onClick={()=>{setSelected(i);onState(i)}}>{t(label)}</button>)}
    </div>
    <p className="ledger-result" role="status" aria-atomic="true">{t(selected===0
      ? ['Escolha um registro fictício para verificar.','Choose a fictional record to check.']
      : selected===1
        ? ['Nó A: passa. Nó B: passa. A saída ainda não foi gasta e as demais regras do exemplo foram cumpridas.','Node A: passes. Node B: passes. The output is unspent and the other rules in this example are satisfied.']
        : ['Nó A: rejeita. Nó B: rejeita. A saída já foi gasta.','Node A: rejects. Node B: rejects. The output was already spent.'])}</p>
    <details className="discovery-details">
      <summary>{t(['Como funciona','How it works'])}</summary>
      <p>{t(discoveries.ledger.description)}</p>
      <p>{t(['Cada nó aplica as regras localmente. A verificação deste exemplo não exige votação nem aprovação de todos os participantes.','Each node applies the rules locally. Verification in this example requires neither a vote nor approval from every participant.'])}</p>
      <p>{t(['Bitcoin é dinheiro digital com uma rede própria. O saldo é registrado na rede. A carteira gerencia as chaves que autorizam movimentações.',
        'Bitcoin is digital money with its own network. Balances are recorded on the network. Wallets manage the keys that authorize spending.'])}</p>
      <p>{t(entry.body)}</p>
    </details>
    <details className="discovery-details">
      <summary>{t(['Autonomia, privacidade e acesso','Control, privacy and access'])}</summary>
      <p>{t(['Com uma carteira própria, você pode guardar e enviar bitcoin, inclusive entre países, sem autorização de um banco ou corretora. A rede não exige nome, CPF ou endereço pessoal. Serviços de compra podem exigir identificação e as transações da rede principal são públicas e rastreáveis.',
        'With your own wallet, you can hold and send bitcoin across borders without bank or exchange authorization. The network does not require a name, tax ID or home address. Buying services may require identification, and mainnet transactions are public and traceable.'])}</p>
      <p>{t(['Se o aparelho quebrar, um backup completo e uma carteira compatível podem restaurar o acesso.','If the device breaks, a complete backup and compatible wallet may restore access.'])}</p>
    </details>
  </>
}

const simulations = {
  issuance: [
    {label:['Proposta','Proposal'],body:['O minerador propõe um bloco fictício após encontrar uma prova de trabalho. Os nós ainda precisam verificar todas as regras.','A miner proposes a fictional block after finding proof of work. Nodes still have to verify every rule.']},
    {label:['Bloco válido','Valid block'],body:['Se o bloco cumprir as regras, os nós podem adicioná-lo ao histórico. A nova emissão é limitada pelas regras, separadamente das taxas.','If the block follows the rules, nodes can add it to their history. The rules limit newly issued bitcoin separately from fees.']},
    {label:['Após o halving','After halving'],body:['Neste exemplo, a emissão por bloco cai de quatro unidades ilustrativas para duas. As regras reduzem a emissão de novos bitcoins pela metade a cada 210.000 blocos.','In this example, issuance per block falls from four illustrative units to two. The rules halve newly issued bitcoin every 210,000 blocks.']},
  ],
  scale: [
    {label:['Referência','Reference'],body:['Índice ilustrativo: 100. A rede segue verificando blocos. O número não é uma cotação.','Illustrative index: 100. The network keeps verifying blocks. The number is not a price quote.']},
    {label:['Menor demanda','Lower demand'],body:['Índice ilustrativo: 70. A atividade de verificação pode continuar apesar da queda.','Illustrative index: 70. Verification can continue even as the index falls.']},
    {label:['Maior demanda','Higher demand'],body:['Índice ilustrativo: 130. Um aumento não garante ganhos ou recuperação futura.','Illustrative index: 130. A rise does not guarantee gains or future recovery.']},
  ],
} satisfies Record<string,{label:Copy;body:Copy}[]>

function Simulation({id,t,onState}:{id:'issuance'|'scale'|'keys';t:Localize;onState:(value:number)=>void}) {
  const [active,setActive]=useState(0)
  const options:Copy[]=id==='keys'?[['Corretora','Exchange'],['Autocustódia','Self-custody']]:simulations[id].map(item=>item.label)
  return <>
    <div className="discovery-choices" role="group" aria-label={t(discoveries[id].title)}>
      {options.map((label,i)=><button key={label[0]} type="button" aria-pressed={i===active} onClick={()=>{setActive(i);onState(i)}}>{t(label)}</button>)}
    </div>
    <div className="discovery-paper" aria-live="polite" aria-atomic="true">
      {id==='keys'?<><h3>{t(models[active].title)}</h3>{models[active].details.map(copy=><p key={copy[0]}>{inline(t(copy))}</p>)}</>:
        <p>{t(simulations[id][active].body)}</p>}
    </div>
  </>
}

export function DiscoveryDialog({id,lang,onDismiss,onState}:{id:DiscoveryId;lang:Language;onDismiss:()=>void;onState:(value:number)=>void}) {
  const dialog=useRef<HTMLDialogElement>(null)
  const title=useId()
  const t:Localize=copy=>pick(lang,copy)
  useLayoutEffect(()=>{
    const element=dialog.current!
    element.showModal()
    return ()=>{if(element.open)element.close()}
  },[])
  return <dialog ref={dialog} className="discovery-dialog" data-discovery={id} aria-labelledby={title}
    onCancel={event=>{event.preventDefault();onDismiss()}} onClick={event=>{if(event.target===event.currentTarget)onDismiss()}}>
    <div className="discovery-sheet">
      <div className="discovery-header">
        <h2 id={title}>{t(discoveries[id].title)}</h2>
        <button autoFocus type="button" className="discovery-close" onClick={onDismiss} aria-label={t(['Fechar descoberta','Close discovery'])}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
        </button>
      </div>
      {id!=='ledger'&&<p>{t(discoveries[id].description)}</p>}
      {id==='archive'&&<p className="history-interpretation">{t([
        'A cena é uma interpretação visual. O link em cada registro leva à fonte histórica.',
        'The scene is a visual interpretation. Each record links to its historical source.',
      ])}</p>}
      {id==='receipts'?<Receipts lang={lang} t={t}/>:id==='archive'?<Archive t={t}/>:id==='ledger'?<Ledger t={t} onState={onState}/>:
        id==='coin'?<><Calculator lang={lang} embedded onAmountChange={onState}/><p>{t([
          'A grade mostra faixas aproximadas de quantidade. O resultado da calculadora é exato.',
          'The grid shows approximate ranges of quantity. The calculator result is exact.',
        ])}</p></>:id==='issuance'||id==='scale'||id==='keys'?
          <Simulation id={id} t={t} onState={onState}/>:Object.hasOwn(transactionDiscoveries,id)?
            <TransactionDiscovery id={id as TransactionDiscoveryId} lang={lang} onState={onState}/>:
            Object.hasOwn(securityDiscoveries,id)?<SecurityDiscovery id={id as SecurityId} lang={lang} onState={onState}/>:
              <WalletDiscovery id={id as WalletDiscoveryId} lang={lang} onState={onState}/>}
      <RelatedQuestion id={id} lang={lang}/>
    </div>
  </dialog>
}
