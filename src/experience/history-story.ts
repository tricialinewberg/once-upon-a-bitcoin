import { milestones } from '../chapter-history'
import type { Copy } from '../content'

export const opening: Copy[] = [
  ['Era uma vez um mundo em que as pessoas precisavam encontrar maneiras de trocar aquilo que tinham por aquilo de que necessitavam.',
    'Once upon a time, people had to find ways to trade what they had for what they needed.'],
  ['Em diferentes lugares e épocas, surgiram diversas formas de representar e transferir valor.',
    'In different places and at different times, people found different ways to represent and transfer value.'],
  ['O dinheiro mudou. As sociedades mudaram. A tecnologia também.',
    'Money changed. Societies changed. So did technology.'],
  ['Até que, em 2008, uma nova proposta surgiu: seria possível criar dinheiro digital sem depender de uma autoridade central?',
    'Then, in 2008, a new proposal asked: could digital money work without a central authority?'],
  ['Essa ideia recebeu um nome: Bitcoin.', 'That idea had a name: Bitcoin.'],
]

const earlyEconomy: Copy = [
  'Os primeiros participantes mineravam com computadores pessoais. No início de 2009, ainda não havia um preço de mercado estabelecido. No fim daquele ano, o New Liberty Standard publicou estimativas de câmbio baseadas no custo da eletricidade.',
  'Early participants mined on personal computers. In early 2009, there was no established market price. Later that year, New Liberty Standard published exchange-rate estimates based on electricity costs.',
]

export const earlyEconomySource = ['New Liberty Standard · On the Origins of Bitcoin', 'https://nakamotoinstitute.org/library/on-the-origins-of-bitcoin/'] as const
export const history = milestones.map(item => ({
  ...item,
  narration: item.year === 2009 ? [item.body, earlyEconomy] : item.year === 2008 ? [item.body, [
    'A proposta reuniu criptografia, uma rede descentralizada e prova de trabalho para verificar pagamentos sem uma autoridade central.',
    'The proposal brought together cryptography, a decentralized network and proof of work to verify payments without a central authority.',
  ] as Copy] : [item.body],
}))

export const invitation: Copy[] = [
  ['Agora que você conhece a história do Bitcoin...', 'Now that you know the story of Bitcoin...'],
  ['Que tal fazer parte dela?', 'What if you could become part of it?'],
  ['Vamos descobrir como tudo isso funciona na prática.', "Let's discover how it all works in practice."],
]

export const historyStart = .17
export const historyStep = .08
export const practiceStart = historyStart + history.length * historyStep
export const historyPosition = (index: number) => historyStart + index * historyStep
export const stationZ = (index: number) => -2.8 - index * 4.4
