import type { ReactNode } from 'react';
import { useStore } from 'zustand';
import { GAME, NEXT_UPDATE } from '@/content/credits';
import { commands } from '@/shared/commands';
import { type PanelId, panelStore } from '@/shared/stores/panelStore';
import { ButtonMenu } from '../components/ButtonMenu';
import { PixelButton } from '../components/PixelButton';
import './gamePanel.css';
import { Bag } from './Bag';
import { PauseMenu } from './PauseMenu';

const close = () => commands.emit('panel:close', undefined);
const visit = (url: string) => window.open(url, '_blank', 'noopener');

const PANELS: Record<PanelId, ReactNode> = {
  ending: <Ending />,
  support: <Support />,
  pause: <PauseMenu />,
  nothing: <Nothing />,
  cake: <Bag onClose={() => {}} isLast />,
};

/** Painéis que cobrem o jogo: o fim do que já existe, o apoio ao autor e a pausa. */
export function GamePanel() {
  const panel = useStore(panelStore, (state) => state.panel);
  if (!panel) return null;
  return (
    <section className="game-panel" data-panel={panel} aria-label="Aviso">
      <div className="game-panel-box">{PANELS[panel]}</div>
    </section>
  );
}

/** O prêmio de Umbravel. A frase demora, para o vazio vir primeiro. */
function Nothing() {
  return (
    <>
      <h2>Recompensa</h2>
      <div className="game-panel-nothing">
        <p>Não há nada aqui.</p>
      </div>
      <ButtonMenu label="Recompensa" className="game-panel-menu">
        <PixelButton onClick={close}>Fechar</PixelButton>
      </ButtonMenu>
    </>
  );
}

function Ending() {
  const { title, lines } = NEXT_UPDATE;
  return (
    <>
      <h2>{title}</h2>
      {lines.map((line) => (
        <p key={line}>{line}</p>
      ))}
      <ButtonMenu label={title} className="game-panel-menu ending-menu">
        <PixelButton onClick={close}>Seguir explorando</PixelButton>
      </ButtonMenu>
    </>
  );
}

function Support() {
  return (
    <>
      <h2>Onde o Céu Caiu</h2>
      <p>Adaptação por {GAME.author}</p>
      <ButtonMenu label="Sobre o jogo" className="game-panel-menu">
        <PixelButton onClick={() => visit(GAME.page)}>Ver no GitHub</PixelButton>
        <PixelButton onClick={close}>Voltar ao jogo</PixelButton>
      </ButtonMenu>
    </>
  );
}
