import React, { useRef, useState } from 'react';
import Draggable from 'react-draggable';
import styled, { keyframes } from 'styled-components';
import { GripVertical, Sparkles, X } from 'lucide-react';

const theme = {
  bg: '#e0e5ec',
  text: '#334155',
  textMuted: '#64748b',
  accent: '#3b82f6',
  glowCyan: '#38bdf8',
  glowBlue: '#0ea5e9',
  shadowLight: '#ffffff',
  shadowDark: '#a3b1c6',
};

const floatIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(-20px) scale(0.94);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`;

// Levitação contínua (separada do Draggable para não conflitar com o transform de arraste)
const hoverShip = keyframes`
  0%, 100% {
    transform: translateY(0px);
    box-shadow: 
      0 22px 35px -8px rgba(56, 189, 248, 0.42),
      0 10px 20px -5px rgba(59, 130, 246, 0.25),
      8px 8px 16px ${theme.shadowDark},
      -8px -8px 16px ${theme.shadowLight};
  }
  50% {
    transform: translateY(-6px);
    box-shadow: 
      0 30px 45px -6px rgba(56, 189, 248, 0.55),
      0 14px 26px -4px rgba(59, 130, 246, 0.32),
      10px 10px 20px ${theme.shadowDark},
      -10px -10px 20px ${theme.shadowLight};
  }
`;

// Rotação dos propulsores de loading
const spinThruster = keyframes`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;

const DraggableWrapper = styled.div`
  position: absolute;
  top: 1.5rem;
  left: 1.5rem;
  z-index: 50;
  max-width: 350px;
  cursor: grab;
  user-select: none;
  animation: ${floatIn} 0.6s cubic-bezier(0.22, 1, 0.36, 1);

  &:active {
    cursor: grabbing;
  }

  @media (max-width: 640px) {
    top: 1rem;
    left: 1rem;
    right: 1rem;
    max-width: none;
  }
`;

const ShipBody = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1.05rem 1.25rem;
  border-radius: 22px;
  background-color: ${theme.bg};
  border: 1px solid rgba(255, 255, 255, 0.65);
  animation: ${hoverShip} 3.6s ease-in-out infinite;
  transition: transform 0.2s ease;

  ${DraggableWrapper}:active & {
    animation-play-state: paused;
    transform: translateY(-2px) scale(0.99);
    box-shadow: 
      0 14px 25px -5px rgba(56, 189, 248, 0.5),
      4px 4px 10px ${theme.shadowDark},
      -4px -4px 10px ${theme.shadowLight};
  }

  @media (max-width: 640px) {
    padding: 0.95rem 1.1rem;
    border-radius: 18px;
  }
`;

// Círculo propulsor nos 4 cantos com anel de luz azul girando
const Thruster = styled.span`
  position: absolute;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background-color: ${theme.bg};
  box-shadow: 
    inset 1.5px 1.5px 3px ${theme.shadowDark},
    inset -1.5px -1.5px 3px ${theme.shadowLight},
    0 0 8px rgba(56, 189, 248, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;

  /* Posicionamento nos 4 cantos */
  ${({ $pos }) => $pos === 'tl' && 'top: 7px; left: 7px;'}
  ${({ $pos }) => $pos === 'tr' && 'top: 7px; right: 7px;'}
  ${({ $pos }) => $pos === 'bl' && 'bottom: 7px; left: 7px;'}
  ${({ $pos }) => $pos === 'br' && 'bottom: 7px; right: 7px;'}

  /* Anel de luz girando (efeito loading/turbina) */
  &::before {
    content: '';
    position: absolute;
    inset: 1.5px;
    border-radius: 50%;
    background: conic-gradient(
      from 0deg,
      transparent 0deg,
      transparent 160deg,
      ${theme.glowCyan} 290deg,
      #ffffff 360deg
    );
    animation: ${spinThruster} 1.4s linear infinite;
  }

  /* Núcleo interno para transformar o gradiente em um anel luminoso */
  &::after {
    content: '';
    position: relative;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background-color: #e0f2fe;
    box-shadow: 0 0 6px ${theme.glowCyan};
    z-index: 1;
  }
`;

const DragHandle = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${theme.textMuted};
  flex-shrink: 0;
`;

const IconWell = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 12px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${theme.bg};
  color: ${theme.accent};
  box-shadow: inset 3px 3px 6px ${theme.shadowDark}, inset -3px -3px 6px ${theme.shadowLight};
`;

const TextContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  flex: 1;
  min-width: 0;
`;

const WelcomeTitle = styled.strong`
  font-size: 0.92rem;
  font-weight: 800;
  color: ${theme.accent};
  line-height: 1.25;
`;

const WelcomeSubtitle = styled.span`
  font-size: 0.78rem;
  font-weight: 600;
  color: ${theme.textMuted};
  line-height: 1.35;
`;

const CloseButton = styled.button`
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 9px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: ${theme.bg};
  color: ${theme.textMuted};
  box-shadow: 3px 3px 6px ${theme.shadowDark}, -3px -3px 6px ${theme.shadowLight};
  cursor: pointer;
  transition: all 0.2s ease;
  z-index: 2;

  &:hover {
    color: ${theme.accent};
    box-shadow: inset 2px 2px 4px ${theme.shadowDark}, inset -2px -2px 4px ${theme.shadowLight};
  }
`;

const Aviso = () => {
  const [visible, setVisible] = useState(true);
  const nodeRef = useRef(null);

  if (!visible) return null;

  return (
    <Draggable nodeRef={nodeRef} bounds="body" cancel="button">
      <DraggableWrapper ref={nodeRef} title="Clique e arraste para mover">
        <ShipBody>
          {/* 4 Propulsores nos cantos */}
          <Thruster $pos="tl" aria-hidden="true" />
          <Thruster $pos="tr" aria-hidden="true" />
          <Thruster $pos="bl" aria-hidden="true" />
          <Thruster $pos="br" aria-hidden="true" />

          <DragHandle aria-hidden="true">
            <GripVertical size={16} />
          </DragHandle>

          <IconWell aria-hidden="true">
            <Sparkles size={18} />
          </IconWell>

          <TextContent>
            <WelcomeTitle>Bem-vindo ao meu portfólio!</WelcomeTitle>
            <WelcomeSubtitle>
              Explore meus projetos e experiências — dica: você pode arrastar este card.
            </WelcomeSubtitle>
          </TextContent>

          <CloseButton
            type="button"
            aria-label="Fechar aviso de boas-vindas"
            onClick={() => setVisible(false)}
          >
            <X size={14} />
          </CloseButton>
        </ShipBody>
      </DraggableWrapper>
    </Draggable>
  );
};

export default Aviso;
