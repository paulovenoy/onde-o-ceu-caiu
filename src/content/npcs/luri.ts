import type { Point } from '../../core/movement/ellipse';
import type { Npc } from './types';

/** Luri fala de quem fez o jogo e abre o painel de apoio. Aparece em mais de um lugar. */
export const luriAt = ({ x, y }: Point): Npc => ({
  id: 'luri',
  name: 'Luri',
  x,
  y,
  talks: [
    ['Oi, {nome}! Sou Luri. Guardo o registro desta viagem. Quer dar uma olhada?'],
    ['Voltou! O registro continua aqui.'],
  ],
});
