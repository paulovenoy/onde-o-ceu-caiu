import type { DialogueLine } from '@/core/dialogue/types';

const speaker = 'Deusa';

export const goddessAwakening: readonly DialogueLine[] = [
  { speaker, text: 'A estrela Venoy, a mais brilhante no céu, saiu do lugar.' },
  {
    speaker,
    text: 'Primeiro, os ponteiros viraram para o chão. Depois, ouvimos os pedaços dela baterem nos telhados.',
  },
  {
    speaker,
    text: 'Encontrei você onde o primeiro caiu. Os altares guardam o que a queda levou. Toque neles.',
  },
  { speaker, text: 'Que sangue corre em você?' },
];

export const goddessAsksClass: readonly DialogueLine[] = [
  { speaker, text: 'Uma arma pode pesar na mão e ainda assim parecer sua. Qual você reconhece?' },
];

export const goddessAsksLook: readonly DialogueLine[] = [
  { speaker, text: 'A água do altar ficou quieta. Chegue mais perto. Quem está olhando de volta?' },
];

export const goddessOffersBlessing: readonly DialogueLine[] = [
  { speaker, text: 'Leve uma bênção. Daqui em diante, os caminhos mudam enquanto a gente anda.' },
];

export const goddessAsksName: readonly DialogueLine[] = [
  { speaker, text: 'Agora me diga: qual é o seu nome?' },
];

export const goddessSaysFarewell = (
  name: string,
  race: string,
  job: string,
): readonly DialogueLine[] => [
  { speaker, text: `${name}. ${race}, ${job}.` },
  {
    speaker,
    text: 'Pronto. Mesmo que as placas mudem de lugar, alguém vai saber por quem chamar.',
  },
];

export const goddessOffersGuide: readonly DialogueLine[] = [
  { speaker, text: 'O caminho começa escuro. Não quero que você ande sem ninguém.' },
  { speaker, text: 'Escolha quem vai ao seu lado até o primeiro grande perigo.' },
];
