import React, { useState } from 'react';
import styled from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLayerGroup, faCode, faServer, faArrowRight } from '@fortawesome/free-solid-svg-icons';

const theme = {
  bg: '#e0e5ec',
  text: '#4a5568',
  textMuted: '#718096',
  accent: '#3b82f6',
  shadowLight: '#ffffff',
  shadowDark: '#a3b1c6',
};

const specialties = [
  {
    title: 'Front-End',
    icon: faCode,
    summary: 'Interfaces modernas, responsivas e focadas em experiência do usuário.',
    skills: ['React', 'Tailwind CSS', 'JavaScript', 'Vue.js', 'Styled Components'],
  },
  {
    title: 'Full-Stack',
    icon: faLayerGroup,
    summary: 'Desenvolvimento ponta a ponta integrando interfaces reativas a APIs robustas.',
    skills: ['JavaScript', 'React', 'Vite', 'Java', 'PHP', 'SQL'],
  },
  {
    title: 'Back-End',
    icon: faServer,
    summary: 'Arquitetura de servidores, regras de negócio e persistência de dados.',
    skills: ['Node.js', 'Python', 'SQL', 'Java', 'CRUD', 'RESTful APIs'],
  },
];

const SkillCard = ({ title, icon, summary, skills, onSelect }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const toggleCard = () => setIsFlipped((prev) => !prev);

  return (
    <CardShell
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onClick={toggleCard}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleCard();
        }
      }}
      role="button"
      tabIndex={0}
      aria-expanded={isFlipped}
      aria-label={`${title}: ${isFlipped ? 'Ocultar tecnologias' : 'Ver tecnologias'}`}
      $isFlipped={isFlipped}
    >
      <Face $visible={!isFlipped}>
        <IconWell>
          <FontAwesomeIcon icon={icon} />
        </IconWell>
        <CardTitle>{title}</CardTitle>
        <CardSummary>{summary}</CardSummary>
        <HintBadge>
          <span>Explorar stack</span>
          <FontAwesomeIcon icon={faArrowRight} />
        </HintBadge>
      </Face>

      <Face $visible={isFlipped} $isBack>
        <BackTitle>{title}</BackTitle>
        <SkillsGrid>
          {skills.map((skill) => (
            <SkillPill key={skill}>{skill}</SkillPill>
          ))}
        </SkillsGrid>
        {onSelect && (
          <ActionButton
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(title);
            }}
          >
            Saiba Mais
          </ActionButton>
        )}
      </Face>
    </CardShell>
  );
};

const Trio = ({ onSelectCategory }) => {
  return (
    <Section aria-label="Especialidades técnicas">
      <TrioRow>
        {specialties.map((item) => (
          <SkillCard
            key={item.title}
            title={item.title}
            icon={item.icon}
            summary={item.summary}
            skills={item.skills}
            onSelect={onSelectCategory}
          />
        ))}
      </TrioRow>
    </Section>
  );
};

export default Trio;

/* ==================== STYLED COMPONENTS ==================== */

const Section = styled.section`
  width: 100%;
  max-width: 1180px;
  margin: 0 auto;
  padding: 3rem 1.5rem;
  box-sizing: border-box;
`;

/* Mantém os 3 cards lado a lado na horizontal */
const TrioRow = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(260px, 1fr));
  gap: 2rem;
  align-items: stretch;
  overflow-x: auto;
  padding: 1rem 0.5rem 1.5rem; /* Espaço extra para não cortar as sombras neumórficas */
  scroll-snap-type: x mandatory;

  /* Estilização discreta da barra de rolagem em telas muito pequenas */
  &::-webkit-scrollbar {
    height: 6px;
  }
  &::-webkit-scrollbar-thumb {
    background-color: ${theme.shadowDark};
    border-radius: 9999px;
  }
`;

const CardShell = styled.div`
  position: relative;
  width: 100%;
  min-height: 320px;
  border-radius: 26px;
  background-color: ${theme.bg};
  cursor: pointer;
  user-select: none;
  scroll-snap-align: center;
  box-shadow: ${({ $isFlipped }) =>
    $isFlipped
      ? `inset 7px 7px 14px ${theme.shadowDark}, inset -7px -7px 14px ${theme.shadowLight}`
      : `10px 10px 20px ${theme.shadowDark}, -10px -10px 20px ${theme.shadowLight}`};
  transition: box-shadow 0.35s ease, transform 0.25s ease;

  &:hover {
    transform: translateY(-4px);
  }

  &:focus-visible {
    outline: 2px solid ${theme.accent};
    outline-offset: 4px;
  }
`;

const Face = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem 1.35rem;
  text-align: center;
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  visibility: ${({ $visible }) => ($visible ? 'visible' : 'hidden')};
  transform: ${({ $visible }) => ($visible ? 'scale(1)' : 'scale(0.96)')};
  transition: opacity 0.3s ease, transform 0.3s ease, visibility 0.3s ease;
`;

const IconWell = styled.div`
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background-color: ${theme.bg};
  color: ${theme.accent};
  font-size: 1.55rem;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.15rem;
  box-shadow: inset 5px 5px 10px ${theme.shadowDark}, inset -5px -5px 10px ${theme.shadowLight};
`;

const CardTitle = styled.h2`
  font-size: 1.45rem;
  font-weight: 800;
  color: ${theme.text};
  margin: 0 0 0.6rem;
`;

const CardSummary = styled.p`
  font-size: 0.9rem;
  line-height: 1.5;
  color: ${theme.textMuted};
  margin: 0 0 1.4rem;
`;

const HintBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.78rem;
  font-weight: 700;
  color: ${theme.accent};
  padding: 0.45rem 1rem;
  border-radius: 9999px;
  background-color: ${theme.bg};
  box-shadow: 4px 4px 8px ${theme.shadowDark}, -4px -4px 8px ${theme.shadowLight};
`;

const BackTitle = styled.h3`
  font-size: 1.2rem;
  font-weight: 800;
  color: ${theme.accent};
  margin: 0 0 1.15rem;
`;

const SkillsGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.55rem;
  margin-bottom: 1.35rem;
`;

const SkillPill = styled.span`
  font-size: 0.8rem;
  font-weight: 700;
  color: ${theme.text};
  background-color: ${theme.bg};
  padding: 0.4rem 0.85rem;
  border-radius: 9999px;
  box-shadow: 4px 4px 8px ${theme.shadowDark}, -4px -4px 8px ${theme.shadowLight};
`;

const ActionButton = styled.button`
  border: none;
  padding: 0.6rem 1.3rem;
  border-radius: 14px;
  background-color: ${theme.bg};
  color: ${theme.accent};
  font-size: 0.85rem;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 5px 5px 10px ${theme.shadowDark}, -5px -5px 10px ${theme.shadowLight};
  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
    box-shadow: inset 3px 3px 6px ${theme.shadowDark}, inset -3px -3px 6px ${theme.shadowLight};
  }
`;
