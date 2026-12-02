import React from 'react';
import styled, { keyframes } from 'styled-components';

const theme = {
  bg: '#e0e5ec',
  text: '#4a5568',
  textMuted: '#718096',
  accent: '#3b82f6',
  track: '#d1d9e6',
  shadowLight: '#ffffff',
  shadowDark: '#a3b1c6',
};

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`;

const Circle = ({ percentage = 0, color = theme.accent, label }) => {
  // Garante que a porcentagem fique sempre entre 0 e 100
  const safePercentage = Math.min(100, Math.max(0, Number(percentage) || 0));

  const size = 140;
  const strokeWidth = 10;
  const center = size / 2;
  const radius = center - strokeWidth; // 60px com margem exata para a borda arredondada não cortar
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (safePercentage / 100) * circumference;

  return (
    <OuterRing
      role="progressbar"
      aria-valuenow={safePercentage}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label || `Progresso: ${safePercentage}%`}
    >
      <InnerWell>
        <ProgressSvg viewBox={`0 0 ${size} ${size}`}>
          {/* Trilho de fundo */}
          <TrackCircle
            cx={center}
            cy={center}
            r={radius}
            strokeWidth={strokeWidth}
          />

          {/* Barra de progresso iniciando no topo (12h) */}
          <ProgressArc
            cx={center}
            cy={center}
            r={radius}
            stroke={color}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            transform={`rotate(-90 ${center} ${center})`}
          />

          {/* Texto proporcional ao viewBox */}
          <PercentageText x="50%" y={label ? '46%' : '50%'} $color={color}>
            {safePercentage}%
          </PercentageText>

          {label && (
            <LabelText x="50%" y="65%">
              {label}
            </LabelText>
          )}
        </ProgressSvg>
      </InnerWell>
    </OuterRing>
  );
};

export default Circle;

/* ==================== STYLED COMPONENTS ==================== */

const OuterRing = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: clamp(150px, 18vw, 210px);
  height: clamp(150px, 18vw, 210px);
  padding: 1.1rem;
  border-radius: 50%;
  background-color: ${theme.bg};
  box-shadow: 10px 10px 20px ${theme.shadowDark}, -10px -10px 20px ${theme.shadowLight};
  animation: ${fadeIn} 0.5s ease-out;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  user-select: none;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 14px 14px 26px ${theme.shadowDark}, -14px -14px 26px ${theme.shadowLight};
  }
`;

const InnerWell = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  padding: 0.5rem;
  border-radius: 50%;
  background-color: ${theme.bg};
  /* Direção da luz consistente com OuterRing (topo-esquerda claro, base-direita escuro) */
  box-shadow: inset 6px 6px 12px ${theme.shadowDark}, inset -6px -6px 12px ${theme.shadowLight};
`;

const ProgressSvg = styled.svg`
  width: 100%;
  height: 100%;
  overflow: visible;
`;

const TrackCircle = styled.circle`
  fill: none;
  stroke: ${theme.track};
  opacity: 0.7;
`;

const ProgressArc = styled.circle`
  fill: none;
  stroke-linecap: round;
  transition: stroke-dashoffset 0.7s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.3s ease;
`;

const PercentageText = styled.text`
  font-size: 26px; /* Proporcional ao viewBox 140x140 (evita corte) */
  font-weight: 800;
  fill: ${({ $color }) => $color || theme.text};
  text-anchor: middle;
  dominant-baseline: central;
`;

const LabelText = styled.text`
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  fill: ${theme.textMuted};
  text-anchor: middle;
  dominant-baseline: central;
`;
