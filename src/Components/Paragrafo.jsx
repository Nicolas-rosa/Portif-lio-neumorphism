import React from 'react';
import styled from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCode, faMapMarkerAlt, faCheckCircle, faLaptopCode } from '@fortawesome/free-solid-svg-icons';

const theme = {
  bg: '#e0e5ec',
  text: '#334155',
  textMuted: '#64748b',
  accent: '#3b82f6',
  success: '#10b981',
  shadowLight: '#ffffff',
  shadowDark: '#a3b1c6',
};

const Paragrafo = ({
  name = 'Sobre Mim',
  role = 'Desenvolvedor Full-Stack',
  location = 'Brasil • Remoto',
  status = 'Disponível para projetos',
  imageUrl = 'https://i.ibb.co/X5v1mRh/Whats-App-Image-2024-06-08-at-21-41-41.jpg',
  imageAlt = 'Foto do desenvolvedor fullstack ao ar livre com o mar ao fundo',
  bio = 'Olá! Eu sou um desenvolvedor fullstack com experiência em diversas tecnologias e frameworks. Adoro criar soluções eficientes e inovadoras para problemas complexos. Estou sempre em busca de novos desafios e oportunidades para aprender e crescer profissionalmente.',
  highlights = [
    { label: 'Foco', value: 'Full-Stack Web', icon: faLaptopCode },
    { label: 'Arquitetura', value: 'APIs & UI/UX', icon: faCode },
  ],
}) => {
  return (
    <Section aria-labelledby="about-heading">
      <MainShell>
        {/* Coluna Esquerda: Moldura Retrato Vertical Ampliada */}
        <PhotoColumn>
          <PortraitOuterFrame>
            <PortraitInnerBezel>
              <PortraitImg src={imageUrl} alt={imageAlt} loading="lazy" />
            </PortraitInnerBezel>
          </PortraitOuterFrame>

          <StatusPill>
            <PulseDot aria-hidden="true" />
            <span>{status}</span>
          </StatusPill>
        </PhotoColumn>

        {/* Coluna Direita: Identidade, Bio Cavada e Destaques */}
        <ContentColumn>
          <TopBar>
            <RoleChip>
              <FontAwesomeIcon icon={faCheckCircle} />
              <span>{role}</span>
            </RoleChip>
            <LocationTag>
              <FontAwesomeIcon icon={faMapMarkerAlt} />
              <span>{location}</span>
            </LocationTag>
          </TopBar>

          <Title id="about-heading">{name}</Title>

          <BioInsetPanel>
            <BioText>{bio}</BioText>
          </BioInsetPanel>

          <HighlightsRow>
            {highlights.map((item) => (
              <MetricTile key={item.label}>
                <MetricIconWell>
                  <FontAwesomeIcon icon={item.icon} />
                </MetricIconWell>
                <div>
                  <MetricLabel>{item.label}</MetricLabel>
                  <MetricValue>{item.value}</MetricValue>
                </div>
              </MetricTile>
            ))}
          </HighlightsRow>
        </ContentColumn>
      </MainShell>
    </Section>
  );
};

export default Paragrafo;

/* ==================== STYLED COMPONENTS ==================== */

const Section = styled.section`
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 4.5rem 2rem;
  box-sizing: border-box;
`;

const MainShell = styled.article`
  display: grid;
  grid-template-columns: minmax(300px, 380px) 1fr;
  gap: clamp(2.5rem, 5vw, 4.5rem);
  align-items: center;
  padding: clamp(2.25rem, 4.5vw, 3.75rem);
  border-radius: 42px;
  background-color: ${theme.bg};
  box-shadow: 18px 18px 36px ${theme.shadowDark}, -18px -18px 36px ${theme.shadowLight};

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    justify-items: center;
  }
`;

const PhotoColumn = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
  width: 100%;
  max-width: 380px;
`;

const PortraitOuterFrame = styled.div`
  width: 100%;
  aspect-ratio: 3 / 4;
  padding: 1.1rem;
  border-radius: 32px;
  background-color: ${theme.bg};
  box-shadow: 12px 12px 24px ${theme.shadowDark}, -12px -12px 24px ${theme.shadowLight};
  box-sizing: border-box;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
`;

const PortraitInnerBezel = styled.div`
  width: 100%;
  height: 100%;
  padding: 8px;
  border-radius: 24px;
  background-color: ${theme.bg};
  box-shadow: inset 6px 6px 12px ${theme.shadowDark}, inset -6px -6px 12px ${theme.shadowLight};
  box-sizing: border-box;
  overflow: hidden;
`;

const PortraitImg = styled.img`
  width: 100%;
  height: 100%;
  border-radius: 18px;
  object-fit: cover;
  object-position: center 15%;
  display: block;
  transition: transform 0.45s cubic-bezier(0.25, 1, 0.5, 1);

  ${PortraitOuterFrame}:hover & {
    transform: scale(1.035);
  }
`;

const StatusPill = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.65rem 1.35rem;
  border-radius: 9999px;
  background-color: ${theme.bg};
  color: ${theme.text};
  font-size: 0.9rem;
  font-weight: 700;
  box-shadow: inset 4px 4px 8px ${theme.shadowDark}, inset -4px -4px 8px ${theme.shadowLight};
`;

const PulseDot = styled.span`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: ${theme.success};
  box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.25);
`;

const ContentColumn = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;

  @media (max-width: 900px) {
    align-items: center;
    text-align: center;
  }
`;

const TopBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.25rem;

  @media (max-width: 900px) {
    justify-content: center;
  }
`;

const RoleChip = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.55rem 1.25rem;
  border-radius: 9999px;
  background-color: ${theme.bg};
  color: ${theme.accent};
  font-size: 0.92rem;
  font-weight: 800;
  box-shadow: 5px 5px 10px ${theme.shadowDark}, -5px -5px 10px ${theme.shadowLight};
`;

const LocationTag = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.92rem;
  font-weight: 600;
  color: ${theme.textMuted};
`;

const Title = styled.h2`
  font-size: clamp(2.25rem, 3.8vw, 3.1rem);
  font-weight: 800;
  color: ${theme.text};
  margin: 0 0 1.6rem;
  letter-spacing: -0.025em;
`;

const BioInsetPanel = styled.div`
  width: 100%;
  padding: clamp(1.75rem, 3vw, 2.5rem);
  border-radius: 28px;
  background-color: ${theme.bg};
  box-shadow: inset 7px 7px 14px ${theme.shadowDark}, inset -7px -7px 14px ${theme.shadowLight};
  margin-bottom: 2.15rem;
  box-sizing: border-box;
`;

const BioText = styled.p`
  font-size: clamp(1.05rem, 1.35vw, 1.2rem);
  font-weight: 500;
  line-height: 1.8;
  color: ${theme.text};
  margin: 0;
`;

const HighlightsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.4rem;
  width: 100%;
`;

const MetricTile = styled.div`
  display: flex;
  align-items: center;
  gap: 1.1rem;
  padding: 1.15rem 1.4rem;
  border-radius: 24px;
  background-color: ${theme.bg};
  box-shadow: 7px 7px 14px ${theme.shadowDark}, -7px -7px 14px ${theme.shadowLight};
  text-align: left;
`;

const MetricIconWell = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 16px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${theme.bg};
  color: ${theme.accent};
  font-size: 1.2rem;
  box-shadow: inset 4px 4px 8px ${theme.shadowDark}, inset -4px -4px 8px ${theme.shadowLight};
`;

const MetricLabel = styled.span`
  display: block;
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: ${theme.textMuted};
`;

const MetricValue = styled.strong`
  display: block;
  font-size: 1.05rem;
  font-weight: 800;
  color: ${theme.text};
`;
