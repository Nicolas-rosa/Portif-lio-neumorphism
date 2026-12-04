import React, { useRef, useState, useEffect } from 'react';
import Draggable from 'react-draggable';
import styled, { keyframes } from 'styled-components';
import { GripVertical, Sparkles, X } from 'lucide-react';

const theme = {
  bg: '#e0e5ec',
  text: '#334155',
  textMuted: '#64748b',
  accent: '#3b82f6',
  glowCyan: '#38bdf8',
  shadowLight: '#ffffff',
  shadowDark: '#a3b1c6',
};

const floatIn = keyframes`
  from {
    opacity: 0;
    transform: scale(0.92);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`;

const spinThruster = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const DraggableWrapper = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: calc(100% - 2rem);
  max-width: 360px;
  z-index: 999;
  cursor: grab;
  user-select: none;
  touch-action: none;

  &:active {
    cursor: grabbing;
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
  animation: ${floatIn} 0.5s ease-out;
  box-shadow: 
    0 22px 35px -8px rgba(56, 189, 248, 0.45),
    0 10px 20px -5px rgba(59, 130, 246, 0.25),
    8px 8px 16px ${theme.shadowDark},
    -8px -8px 16px ${theme.shadowLight};
  transition: box-shadow 0.2s ease, transform 0.15s ease;

  ${DraggableWrapper}:active & {
    transform: scale(0.99);
    box-shadow: 
      0 14px 25px -5px rgba(56, 189, 248, 0.55),
      4px 4px 10px ${theme.shadowDark},
      -4px -4px 10px ${theme.shadowLight};
  }

  @media (max-width: 640px) {
    padding: 0.95rem 1.1rem;
    border-radius: 18px;
  }
`;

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

  ${({ $pos }) => $pos === 'tl' && 'top: 7px; left: 7px;'}
  ${({ $pos }) => $pos === 'tr' && 'top: 7px; right: 7px;'}
  ${({ $pos }) => $pos === 'bl' && 'bottom: 7px; left: 7px;'}
  ${({ $pos }) => $pos === 'br' && 'bottom: 7px; right: 7px;'}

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
  const [isAutoMoving, setIsAutoMoving] = useState(true);
  const [position, setPosition] = useState(() => {
    const startX = typeof window !== 'undefined' ? Math.max(16, window.innerWidth / 2 - 180) : 100;
    return { x: startX, y: 100 };
  });

  const nodeRef = useRef(null);
  const posRef = useRef(position);
  posRef.current = position;

  const stopAnimation = () => {
    setIsAutoMoving(false);
  };

  useEffect(() => {
    if (!visible || !isAutoMoving) return;

    let animationFrameId;
    let startTime = null;
    let lastTimestamp = null;
    let directionY = 1;
    let currentY = posRef.current.y;

    const animateZigZag = (timestamp) => {
      if (!startTime) startTime = timestamp;
      if (!lastTimestamp) lastTimestamp = timestamp;

      const deltaTime = (timestamp - lastTimestamp) / 1000;
      lastTimestamp = timestamp;
      const elapsed = (timestamp - startTime) / 1000;

      const cardWidth = nodeRef.current?.offsetWidth || 350;
      const cardHeight = nodeRef.current?.offsetHeight || 95;

      const minX = 16;
      const maxX = Math.max(minX, window.innerWidth - cardWidth - 16);
      const minY = 95;
      const maxY = Math.max(minY, window.innerHeight - cardHeight - 24);

      const verticalSpeed = 65;
      currentY += directionY * verticalSpeed * deltaTime;

      if (currentY >= maxY) {
        currentY = maxY;
        directionY = -1;
      } else if (currentY <= minY) {
        currentY = minY;
        directionY = 1;
      }

      const centerX = (minX + maxX) / 2;
      const amplitudeX = (maxX - minX) / 2;
      const currentX = centerX + Math.sin(elapsed * 1.4) * amplitudeX;

      setPosition({ x: currentX, y: currentY });
      animationFrameId = requestAnimationFrame(animateZigZag);
    };

    animationFrameId = requestAnimationFrame(animateZigZag);

    return () => cancelAnimationFrame(animationFrameId);
  }, [visible, isAutoMoving]);

  // Mantém o card dentro da tela durante o arraste manual sem travar o Draggable
  const handleDrag = (_, data) => {
    const cardWidth = nodeRef.current?.offsetWidth || 350;
    const cardHeight = nodeRef.current?.offsetHeight || 95;

    const clampedX = Math.min(Math.max(8, data.x), Math.max(8, window.innerWidth - cardWidth - 8));
    const clampedY = Math.min(Math.max(8, data.y), Math.max(8, window.innerHeight - cardHeight - 8));

    setPosition({ x: clampedX, y: clampedY });
  };

  if (!visible) return null;

  return (
    <Draggable
      nodeRef={nodeRef}
      cancel="button"
      position={position}
      onStart={stopAnimation}
      onDrag={handleDrag}
    >
      <DraggableWrapper
        ref={nodeRef}
        title="Clique e arraste para mover"
        onMouseEnter={stopAnimation}
        onTouchStart={stopAnimation}
      >
        <ShipBody>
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
            onClick={(e) => {
              e.stopPropagation();
              setVisible(false);
            }}
          >
            <X size={14} />
          </CloseButton>
        </ShipBody>
      </DraggableWrapper>
    </Draggable>
  );
};

export default Aviso;
