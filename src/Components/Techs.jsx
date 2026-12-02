import React, { useRef } from 'react';
import Draggable from 'react-draggable';
import styled from 'styled-components';

// Paleta centralizada alinhada ao Header neumórfico
const theme = {
  bg: '#e0e5ec',
  text: '#4a5568',
  accent: '#3b82f6',
  shadowLight: '#ffffff',
  shadowDark: '#a3b1c6',
};

const Techs = () => {
  // nodeRef evita o aviso "findDOMNode is deprecated" do react-draggable no React 18+
  const nodeRef = useRef(null);

  const techStack = [
    {
      name: 'React',
      color: '#0ea5e9',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
        </svg>
      ),
    },
    {
      name: 'Vite',
      color: '#8b5cf6',
      icon: (
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinejoin="round">
          <path d="M44.86 9.98L25.02 45.45c-.41.73-1.46.74-1.88.01L2.92 9.98c-.45-.79.23-1.76 1.13-1.6l19.86 3.55c.13.02.26.02.38 0l19.44-3.54c.9-.16 1.58.79 1.13 1.59z" />
          <path
            fill="currentColor"
            stroke="none"
            d="M33.57 3.01L19.02 5.86c-.24.05-.42.25-.43.49l-.9 15.12c-.02.36.31.63.65.55l4.05-.93c.38-.09.72.25.64.63l-1.2 5.9c-.08.4.29.74.68.62l2.5-.76c.39-.12.76.22.68.62l-1.91 9.26c-.12.58.65.9.97.4l.22-.33 11.86-23.67c.2-.4-.14-.85-.58-.76l-4.17.8c-.39.08-.73-.29-.62-.67l2.72-9.44c.12-.39-.22-.75-.61-.68z"
          />
        </svg>
      ),
    },
    {
      name: 'Tailwind CSS',
      color: '#06b6d4',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
        </svg>
      ),
    },
  ];

  return (
    <Draggable nodeRef={nodeRef} bounds="parent" handle=".drag-handle">
      <FloatingWidget ref={nodeRef} aria-label="Tecnologias utilizadas no projeto">
        <DragHandle className="drag-handle" title="Arrastar widget">
          <VerticalLabel>MADE BY</VerticalLabel>
          <GripDots aria-hidden="true">
            <span />
            <span />
            <span />
          </GripDots>
        </DragHandle>

        <InsetWell>
          {techStack.map((tech) => (
            <TechBadge
              key={tech.name}
              $hoverColor={tech.color}
              data-tooltip={tech.name}
              aria-label={tech.name}
              tabIndex={0}
            >
              {tech.icon}
            </TechBadge>
          ))}
        </InsetWell>
      </FloatingWidget>
    </Draggable>
  );
};

export default Techs;

/* ==================== STYLED COMPONENTS ==================== */

const FloatingWidget = styled.aside`
  position: fixed;
  right: 1.75rem;
  bottom: 2rem;
  z-index: 50;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.9rem 0.85rem;
  border-radius: 9999px;
  background-color: ${theme.bg};
  box-shadow: 8px 8px 16px ${theme.shadowDark}, -8px -8px 16px ${theme.shadowLight};
  user-select: none;

  @media (max-width: 640px) {
    right: 1rem;
    bottom: 1rem;
    padding: 0.7rem 0.65rem;
  }
`;

const DragHandle = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  padding: 0.5rem 0.15rem;
  cursor: grab;

  &:active {
    cursor: grabbing;
  }
`;

const VerticalLabel = styled.span`
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.18em;
  color: ${theme.accent};
`;

const GripDots = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3px;

  span {
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background-color: ${theme.shadowDark};
  }
`;

/* Cavidade interna (efeito cavado) onde os ícones ficam alojados */
const InsetWell = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: 0.65rem;
  border-radius: 9999px;
  background-color: ${theme.bg};
  box-shadow: inset 5px 5px 10px ${theme.shadowDark}, inset -5px -5px 10px ${theme.shadowLight};
`;

const TechBadge = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background-color: ${theme.bg};
  color: ${theme.text};
  box-shadow: 4px 4px 8px ${theme.shadowDark}, -4px -4px 8px ${theme.shadowLight};
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);

  svg {
    width: 24px;
    height: 24px;
    transition: transform 0.25s ease, color 0.25s ease;
  }

  /* Tooltip neumórfico elegante à esquerda */
  &::before {
    content: attr(data-tooltip);
    position: absolute;
    right: calc(100% + 14px);
    padding: 0.4rem 0.75rem;
    border-radius: 10px;
    background-color: ${theme.bg};
    color: ${theme.text};
    font-size: 0.75rem;
    font-weight: 700;
    white-space: nowrap;
    box-shadow: 4px 4px 8px ${theme.shadowDark}, -4px -4px 8px ${theme.shadowLight};
    opacity: 0;
    pointer-events: none;
    transform: translateX(6px);
    transition: all 0.2s ease;
  }

  &:hover,
  &:focus-visible {
    color: ${({ $hoverColor }) => $hoverColor};
    box-shadow: inset 3px 3px 6px ${theme.shadowDark}, inset -3px -3px 6px ${theme.shadowLight};
    outline: none;

    svg {
      transform: scale(0.92);
    }

    &::before {
      opacity: 1;
      transform: translateX(0);
    }
  }
`;
