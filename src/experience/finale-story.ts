import type { Copy } from '../content'
import { securityEnd } from './security-story'

export const finaleStart=securityEnd
export const finaleSpan=.88
export const finaleEnd=finaleStart+finaleSpan
export const mottoFadeAt=finaleStart+finaleSpan*.95
export const creditsAt=finaleStart+finaleSpan*.985
export const finaleTitle:Copy=['De volta ao livro','Back to the book']
export const finaleLines:Copy[]=[
  ['E assim, chegamos ao final da nossa jornada.','And so, we reach the end of our journey.'],
  ['De uma ideia apresentada ao mundo em 2008 a uma rede que conecta pessoas em diferentes partes do planeta, você descobriu que Bitcoin é muito mais do que seu preço.',"From an idea introduced to the world in 2008 to a network connecting people across the globe, you've discovered that Bitcoin is much more than its price."],
  ['Aprendeu sobre sua história, seu funcionamento, suas possibilidades e as responsabilidades que acompanham a liberdade de cuidar do próprio dinheiro.',"You've explored its history, how it works, its possibilities, and the responsibilities that come with the freedom to manage your own money."],
  ['E agora?','And now?'],
  ['Você já se sente preparado para ter sua primeira carteira de Bitcoin?','Do you feel ready for your first Bitcoin wallet?'],
  ['Espero que esta experiência tenha ajudado você a perceber que o primeiro passo não precisa ser comprar Bitcoin.',"I hope this experience has helped you realize that your first step doesn't have to be buying bitcoin."],
  ['O primeiro passo pode ser simplesmente aprender.','Your first step can simply be learning.'],
  ['E lembre-se: toda liberdade vem acompanhada de responsabilidade.','And remember: freedom comes with responsibility.'],
  ['A sua jornada não precisa terminar aqui.',"Your journey doesn't have to end here."],
  ['Se ainda não explorou os capítulos do Once Upon a Bitcoin, convido você a continuar aprendendo, no seu próprio ritmo.',"If you haven't explored the chapters of Once Upon a Bitcoin yet, I invite you to keep learning at your own pace."],
  ['Porque o conhecimento é a chave.','Because knowledge is the key.'],
  ['Once Upon a Bitcoin.','Once Upon a Bitcoin.'],
  ['Knowledge is the key.','Knowledge is the key.'],
]
