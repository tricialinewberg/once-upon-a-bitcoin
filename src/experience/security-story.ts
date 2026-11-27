import type { Copy } from '../content'
import { motionEnd } from './transaction-story'

export type SecurityId='message'|'sources'|'verification'|'habits'|'review'
export const securityStart=motionEnd
export const securityStep=.145
export const securityFirstStation=28
export const securityStory: {id:SecurityId;title:Copy;lines:Copy[]}[]=[
  {id:'message',title:['Um pedido que pode esperar','A request that can wait'],lines:[
    ['Agora você já sabe como uma carteira funciona, como proteger suas chaves e como receber e enviar bitcoin. Mas existe algo tão importante quanto aprender a utilizar essa tecnologia: aprender a proteger aquilo que é seu.', 'You now know how a wallet works, how to protect its keys and how to receive and send bitcoin. Learning to protect what’s yours is just as important as learning to use the technology.'],
    ['Nem todos que aparecem oferecendo ajuda possuem boas intenções. Você saberia reconhecer uma armadilha? Um falso atendente pode usar medo ou urgência para pedir palavras de recuperação ou uma chave privada.', 'Someone offering help may have other intentions. Would you recognize a trap? An impostor may use fear or urgency to ask for recovery words or a private key.'],
    ['Encerre a conversa e procure o suporte oficial por conta própria. Atendimento legítimo não precisa das palavras, nem mesmo de algumas delas. Sob pressão, não envie dinheiro nem compartilhe segredos.', 'End the conversation and find official support independently. Legitimate support never needs your words, even a few. Under pressure, hold back money and secrets.'],
  ]},
  {id:'sources',title:['Uma promessa merece verificação','A promise deserves a closer look'],lines:[
    ['Sites, anúncios e aplicativos falsos podem parecer familiares. Confira o endereço e o desenvolvedor por uma fonte oficial que você encontrou por conta própria. O primeiro resultado de busca pode ser falso.', 'Fake sites, ads and apps can look familiar. Verify the site and publisher against an official source you found independently. The first search result can be fake.'],
    ['Desconfie de lucro garantido ou de quem pede um pagamento para devolver o dobro. Regras da rede protegem a verificação das transações. Carteiras, plataformas e suas próprias decisões têm riscos diferentes. O Bitcoin não elimina fraude nem risco financeiro.', 'Be skeptical of guaranteed returns or a request to pay first in exchange for double. Network rules protect transaction verification. Wallets, platforms and your own decisions have distinct risks. Bitcoin does not eliminate fraud or financial risk.'],
  ]},
  {id:'verification',title:['Antes que o dinheiro saia','Before money leaves'],lines:[
    ['Um pedido inesperado pode tentar apressar você. Confirme quem pediu por um canal conhecido e independente. Compare o endereço completo, a rede, o método e o valor. Se algo divergir, pare antes de autorizar.', 'An unexpected request can try to rush you. Verify who sent it using an independent, familiar channel. Compare the full address, network, payment method and amount. Stop before authorizing if anything differs.'],
    ['Se as taxas fizerem sentido, use uma pequena transferência de teste. Se você suspeitar de chaves expostas, proteja o acesso em um aparelho confiável e use uma carteira nova. Trocar só o PIN não resolve a exposição das chaves.', 'If the fees make sense, use a small test transfer. If you suspect your keys were exposed, secure access on a trusted device and use a new wallet. Changing the PIN alone does not protect exposed keys.'],
  ]},
  {id:'habits',title:['O que protege no dia a dia','What protects you day to day'],lines:[
    ['Atualize aplicativos e proteja o celular com uma senha. Não divulgue quanto bitcoin possui. Verifique o endereço antes de enviar, teste valores pequenos quando adequado e use novos endereços para receber sempre que possível.', 'Keep apps updated and protect your phone with a passcode. Keep your holdings private. Check addresses before sending, use small test payments when appropriate, and use fresh receiving addresses when possible.'],
    ['Guarde o backup físico em local protegido, separado do aparelho. Fotos, capturas, mensagens e nuvem podem expor as palavras. Em caso de exposição, aja prontamente e mova o que restar quando puder fazer isso com segurança.', 'Store the physical backup somewhere protected, separate from the device. Photos, screenshots, messages and cloud storage can expose the words. If exposure occurs, act promptly and move any remaining funds when you can do so safely.'],
  ]},
  {id:'review',title:['Um momento para refletir','A moment to reflect'],lines:[
    ['O que você já conseguiria explicar a outra pessoa? A revisão é opcional. Marque somente os conceitos que você compreende e volte ao que quiser rever. Você não precisa comprar bitcoin, criar uma carteira ou provar que está pronto.', 'Which ideas could you explain to someone else? The review is optional. Mark only the concepts you understand and revisit anything you want to review. You do not need to buy bitcoin, create a wallet or prove you are ready.'],
    ['A experiência é educativa. Nenhuma carteira é conectada, nenhum segredo é solicitado e nenhum dinheiro é movimentado. Aprenda no seu ritmo. Quando quiser, é hora de voltar ao livro.', 'This experience is educational. It connects no wallets, asks for no secrets and moves no money. Learn at your own pace. When you’re ready, it is time to return to the book.'],
  ]},
]
export const securityPosition=(index:number)=>securityStart+index*securityStep
export const securityEnd=securityPosition(securityStory.length)
