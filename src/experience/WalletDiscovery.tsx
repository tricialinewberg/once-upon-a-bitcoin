import { useState } from 'react'
import { lesson, pick, type Copy, type Language } from '../content'

export type WalletDiscoveryId='wallet'|'labels'|'backup'|'materials'|'incident'|'setup'
type Option={label:Copy;body:Copy;feedback?:'safe'|'caution'}

export const walletDiscoveries={
  wallet:{label:['Comparar carteiras','Compare wallets'],title:['Escolher uma carteira','Choosing a wallet'],description:['Compare quem controla as chaves e qual dispositivo atende às suas necessidades.','Compare who controls the keys and which device suits your needs.']},
  labels:{label:['Testar o que compartilhar','Test what to share'],title:['O que posso compartilhar?','What can I share?'],description:['Escolha a informação solicitada para receber um pagamento fictício. Todos os rótulos são ilustrativos.','Choose what you would share to receive a fictional payment. All labels are illustrative.']},
  backup:{label:['Proteger a frase','Protect the phrase'],title:['Onde fica a frase?','Where should the phrase go?'],description:['A placa mascarada representa uma frase de recuperação. Escolha como protegê-la.','The masked card represents a recovery phrase. Choose how to protect it.']},
  materials:{label:['Examinar papel e metal','Inspect paper and metal'],title:['Suportes para o backup','Backup materials'],description:['Examine os suportes e pense no local onde cada um seria guardado.','Inspect the materials and consider where each would be kept.']},
  incident:{label:['Simular recuperação','Simulate recovery'],title:['O aparelho parou de funcionar','The device stopped working'],description:['Compare três situações fictícias. Nenhuma carteira ou frase real faz parte desta prática.','Compare three fictional situations. No real wallet or phrase is involved.']},
  setup:{label:['Explorar a montagem fictícia','Explore fictional setup'],title:['Preparar uma carteira fictícia','Set up a fictional wallet'],description:['Explore as etapas conceituais. A simulação não gera chaves nem palavras e não movimenta bitcoin.','Explore the conceptual steps. This simulation creates no keys or words and moves no bitcoin.']},
} satisfies Record<WalletDiscoveryId,{label:Copy;title:Copy;description:Copy}>

const options:Record<WalletDiscoveryId,Option[]>={
  wallet:[
    {label:['Custodial','Custodial'],body:['O serviço guarda as chaves e autoriza. Pode oferecer conveniência, mas um bloqueio ou falha do serviço pode afetar seu acesso.','The service holds the keys and authorizes spending. This can be convenient, but a freeze or service failure can affect your access.']},
    {label:['Móvel própria','Mobile self-custody'],body:['Você controla as chaves e o backup. É prática para aprender e usar no dia a dia, mas depende da segurança do celular.','You control the keys and backup. It is convenient for learning and everyday use, but depends on phone security.']},
    {label:['Dispositivo dedicado','Dedicated device'],body:['Um dispositivo dedicado isola as chaves. Pode ser útil para guardar por mais tempo, com configuração correta e um backup protegido.','A dedicated device isolates the keys. It may suit longer-term storage with proper configuration and a protected backup.']},
  ],
  labels:[
    {label:['Endereço de recebimento','Receiving address'],body:['Você pode compartilhar o endereço com quem precisa pagar você. Ele não dá permissão para gastar. Evite publicá-lo sem necessidade.','You can share the address with the person paying you. It does not authorize spending. Avoid publishing it unnecessarily.'],feedback:'safe'},
    {label:['Chave pública','Public key'],body:['Uma chave pública pode verificar assinaturas. Para receber, use o endereço fornecido pela carteira. Divulgar informações públicas sem necessidade pode afetar a privacidade.','A public key can verify signatures. To receive, use the address provided by the wallet. Disclosing public data unnecessarily can affect privacy.'],feedback:'caution'},
    {label:['Chave privada','Private key'],body:['Quem controla a chave privada pode autorizar movimentações. Guarde-a em segredo. Para receber, compartilhe o endereço.','Whoever controls the private key can authorize spending. Keep it secret. To receive, share the address.'],feedback:'caution'},
    {label:['Frase de recuperação','Recovery phrase'],body:['A frase pode restaurar o controle da carteira. Quem a obtiver pode conseguir gastar. Para receber, compartilhe apenas o endereço.','The phrase can restore control of the wallet. Whoever obtains it may be able to spend. To receive, share the address alone.'],feedback:'caution'},
  ],
  backup:[
    {label:['Local físico protegido','Protected physical location'],body:['Guarde o backup fora do aparelho em um local privado e protegido. Confira a ordem, a grafia e o estado do material.','Keep the backup off the device in a private, protected place. Check its order, spelling and condition.'],feedback:'safe'},
    {label:['Captura ou nuvem','Screenshot or cloud'],body:['Uma captura pode sincronizar com outros serviços ou ser acessada por outra pessoa. Prefira um backup físico protegido.','A screenshot can sync to other services or be accessed by someone else. Prefer a protected physical backup.'],feedback:'caution'},
    {label:['Mensagem ou e-mail','Message or email'],body:['Mensagens podem deixar cópias em contas e aparelhos diferentes. Mantenha as palavras fora de conversas, formulários e notas digitais.','Messages can leave copies on different devices and accounts. Keep the words out of conversations, forms and digital notes.'],feedback:'caution'},
  ],
  materials:[
    {label:['Papel','Paper'],body:['É acessível e fácil de conferir. Proteja-o de umidade, fogo e desgaste. Guarde-o longe do aparelho e de olhos curiosos.','It is accessible and easy to check. Protect it from moisture, fire and wear. Store it away from the device and out of sight.']},
    {label:['Metal','Metal'],body:['Um material adequado tende a resistir melhor a calor e água. Grave com clareza e verifique se a ordem foi preservada.','A suitable material generally withstands heat and water better. Mark it clearly and verify the order.']},
    {label:['Cópia separada','Separate copy'],body:['Uma segunda cópia em outro local protegido pode reduzir o risco de perda. Cada cópia precisa do mesmo cuidado e aumenta a superfície de exposição.','A second copy in another protected place can reduce loss risk. Each copy needs equal care and increases exposure.']},
  ],
  incident:[
    {label:['Tenho um backup completo','I have a complete backup'],body:['Use uma carteira compatível em um dispositivo confiável. No cenário fictício, o backup completo permite recuperar o acesso. Verifique os requisitos específicos de cada carteira e saldo.','Use a compatible wallet on a trusted device. In this fictional scenario, the complete backup restores access. Check the requirements for each wallet and balance.'],feedback:'safe'},
    {label:['Perdi aparelho e backup','I lost both device and backup'],body:['Sem outro acesso às chaves, talvez não seja possível restaurar. Entender essa dependência ajuda a proteger o backup antes de precisar dele.','With no other access to the keys, restoration may be impossible. Understanding this dependency helps you protect a backup before you need it.'],feedback:'caution'},
    {label:['Alguém viu a frase','Someone saw the phrase'],body:['Considere as chaves expostas. Use um aparelho confiável e uma carteira nova com novas palavras. Mova o que restar quando puder fazer isso com segurança. Trocar apenas o PIN deixa as chaves antigas expostas.','Treat the keys as exposed. Use a trusted device and a new wallet with new words. Move what remains when you can do so safely. Changing only the PIN leaves the old keys exposed.'],feedback:'caution'},
  ],
  setup:[
    {label:['Fonte oficial','Official source'],body:['Confira o site oficial e o desenvolvedor antes de instalar. A simulação não baixa nenhum aplicativo.','Check the official site and developer before installing. This simulation downloads no app.']},
    {label:['Nova carteira','New wallet'],body:['Em um aplicativo confiável, escolha criar uma carteira nova. O aplicativo cuida da criação segura das chaves. Aqui elas são representadas apenas por formas.','In a trusted app, choose to create a new wallet. The app creates the keys securely. Here they are represented only by shapes.']},
    {label:['Recuperação','Recovery'],body:['Leia como a carteira recupera o acesso e quais dados precisam ser preservados. Formatos e requisitos variam. Não há palavras nesta prática.','Read how the wallet restores access and which data you need to preserve. Formats and requirements vary. There are no words in this exercise.']},
    {label:['Backup físico','Physical backup'],body:['Anote o backup que a carteira real gerar em um suporte físico e confira a ordem. Nesta simulação, a placa continua mascarada.','Record what the real wallet generates on physical material and verify its order. In this simulation the card stays masked.']},
    {label:['Guardar e conferir','Store and verify'],body:['Mantenha o backup separado em um local privado e verifique se foi guardado corretamente. Siga a confirmação do aplicativo apenas no seu dispositivo confiável.','Keep the backup in a separate, private place and check that it is stored properly. Follow the app’s confirmation only on your trusted device.']},
    {label:['Proteger e explorar','Protect and explore'],body:['Proteja o aplicativo e o aparelho com os controles disponíveis. Depois, explore onde consultar o saldo e encontrar as opções de receber e enviar. Você pode conhecer a carteira sem comprar nada.','Protect the app and device using their available controls. Then explore where to check the balance and find the receive and send options. You can learn your way around without buying anything.'],feedback:'safe'},
  ],
}

export function WalletDiscovery({id,lang,onState}:{id:WalletDiscoveryId;lang:Language;onState:(value:number)=>void}){
  const [selected,setSelected]=useState<number|null>(null)
  const t=(copy:Copy)=>pick(lang,copy)
  const active=selected===null?null:options[id][selected]
  const product=id==='wallet'?lesson(8,lang).split(/^## /m)[2].trim().split('\n\n'):[]
  return <>
    <div className="discovery-choices" role="group" aria-label={t(walletDiscoveries[id].title)}>
      {options[id].map(({label},index)=><button key={label[0]} type="button" aria-pressed={index===selected}
        onClick={()=>{setSelected(index);onState(index)}}>{t(label)}</button>)}
    </div>
    <div aria-live="polite" aria-atomic="true">{active&&<div className="discovery-paper" data-outcome={active.feedback}>
      {active.feedback&&<h3>{active.feedback==='safe'?t(['✓ Escolha segura','✓ Safe choice']):t(['Revise esta escolha','Review this choice'])}</h3>}
      <p>{t(active.body)}</p>
    </div>}</div>
    {id==='wallet'&&<details className="discovery-details">
      <summary>{t(['O exemplo pessoal da Trícia','Trícia’s personal example'])}</summary>
      <p>{product[3]}</p><p>{product[4]}</p>
      <p>{t(['A Bitkit é uma carteira móvel de autocustódia e código aberto para Android e iOS. Você pode guardar, receber e enviar bitcoin na rede principal e usar a Lightning com conexões compatíveis.',
        'Bitkit is an open-source mobile self-custody wallet for Android and iOS. You can hold, receive and send bitcoin on the main network and use Lightning with compatible connections.'])}</p>
      <p><a href="https://bitkit.to/">{t(['Site oficial da Bitkit','Official Bitkit site'])}</a></p>
      <p><a href="https://help.bitkit.to/hc/help-center/articles/1702498810-how-can-i-restore-my-wallet">{t(['Guia oficial de recuperação','Official recovery guide'])}</a></p>
    </details>}
    {id==='setup'&&<p className="note">{t(['Demonstração · nenhuma credencial real','Demo · no real credentials'])}</p>}
    {id==='setup'&&<details className="discovery-details" data-bitkit-setup>
      <summary>{t(['Exemplo opcional · preparar a Bitkit','Optional example · setting up Bitkit'])}</summary>
      <ol>
        <li>{t(['Encontre a versão do seu aparelho no site oficial.','Find the version for your device on the official site.'])}</li>
        <li>{t(['No aplicativo, leia os termos e escolha criar uma nova carteira.','In the app, read the terms and select the new-wallet option.'])}</li>
        <li>{t(['Em local privado, registre as 12 palavras geradas pela Bitkit em um suporte físico protegido, na ordem exibida.','In private, record the 12 words Bitkit generates on protected physical material in the order shown.'])}</li>
        <li>{t(['Confira a grafia e use a verificação do backup no próprio aplicativo.','Check the spelling and use the backup verification in the app.'])}</li>
        <li>{t(['Proteja o celular e configure o PIN da carteira. Use biometria se disponível e se preferir.','Secure your phone and set the wallet PIN. Use biometrics if available and you prefer them.'])}</li>
        <li>{t(['Conheça as opções de saldo, recebimento e envio no seu ritmo. Você pode explorar sem comprar bitcoin.','Explore the balance, receive and send options at your pace. You can explore without buying bitcoin.'])}</li>
      </ol>
      <p><a href="https://help.bitkit.to/hc/help-center/en/categories/creating-your-wallet">{t(['Instruções oficiais da Bitkit','Official Bitkit instructions'])}</a></p>
    </details>}
  </>
}
