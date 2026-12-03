import React, { useRef, useState } from 'react';
import Draggable from 'react-draggable';
import styled, { keyframes } from 'styled-components';
import { GripVertical, Sparkles, X } from 'lucide-react';

const theme = {
  bg: '#e0e5ec',
  text: '#334155',
  textMuted: '#64748b',
  accent: '#3b82f6',
  shadowLight: '#ffffff',
  shadowDark: '#a3b1c6',
};

const floatIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(-16px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`;

const AvisoContainer = styled.div`
  position: fixed;
  top: 1.5rem;
  left: 1.5rem;
  z-index: 50;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  max-width: 340px;
  padding: 0.85rem 1.1rem;
  border-radius: 20px;
  background-color: ${theme.bg};
  box-shadow: 8px 8px 16px ${theme.shadowDark}, -8px -8px 16px ${theme.shadowLight};
  cursor: grab;
  user-select: none;
  animation: ${floatIn} 0.6s ease-out;
  transition: box-shadow 0.2s ease;

  &:active {
    cursor: grabbing;
    box-shadow: 4px 4px 10px ${theme.shadowDark}, -4px -4px 10px ${theme.shadowLight};
  }

  @media (max-width: 640px) {
    top: auto;
    bottom: 1rem;
    left: 1rem;
    right: 1rem;
    max-width: none;
    padding: 0.75rem 0.95rem;
    border-radius: 16px;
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
  transition: color 0.2s ease;

  &:hover {
    color: ${theme.accent};
  }
`;

const Aviso = () => {
  const [visible, setVisible] = useState(true);
  const nodeRef = useRef(null);

  if (!visible) return null;

  return (
    <Draggable nodeRef={nodeRef} bounds="parent" cancel="button">
      <AvisoContainer ref={nodeRef} title="Clique e arraste para mover">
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
      </AvisoContainer>
    </Draggable>
  );
};

export default Aviso;
