import React, { useState } from 'react';
import styled from 'styled-components';
import {
  Briefcase,
  GraduationCap,
  Award,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Github,
  Globe,
  Cpu,
  Download,
} from 'lucide-react';

const theme = {
  bg: '#e0e5ec',
  text: '#334155',
  textMuted: '#64748b',
  accent: '#3b82f6',
  shadowLight: '#ffffff',
  shadowDark: '#a3b1c6',
};

const personalInfo = {
  name: 'Nicolas França Castro Rosa',
  role: 'Desenvolvedor Full-Stack',
  age: 19,
  contacts: [
    {
      id: 'email',
      label: 'nicolasfrancacastrorosa@gmail.com',
      href: 'mailto:nicolasfrancacastrorosa@gmail.com',
      icon: Mail,
      external: false,
    },
    {
      id: 'phone',
      label: '(84) 98645-5285',
      href: 'tel:+5584986455285',
      icon: Phone,
      external: false,
    },
    {
      id: 'location',
      label: 'Natal, RN',
      href: null,
      icon: MapPin,
      external: false,
    },
    {
      id: 'linkedin',
      label: '://linkedin.com',
      href: 'https://www.://linkedin.com',
      icon: Linkedin,
      external: true,
    },
    {
      id: 'github',
      label: '://github.com',
      href: 'https://://github.com',
      icon: Github,
      external: true,
    },
  ],
};

const skills = [
  'Desenvolvimento com React e Tailwind',
  'Domínio do Corel Draw e ferramentas de Design',
  'Suporte eficiente de TI',
  'Comunicação limpa e precisa',
  'Facilidade em Aprender',
  'Gerenciamento de Projetos',
  'Marketing Digital',
  'Lógica Algorítmica',
];

const languages = [
  { language: 'Inglês', level: 'Intermediário' },
  { language: 'Norueguês', level: 'Básico' },
];

const experiences = [
  {
    title: 'Desenvolvedor Junior e Responsável pelo TI',
    company: 'Ateliê Ouro Mar',
    period: 'Março 2024 - Atualmente',
    highlights: [
      'Desenvolvimento Web com React, Tailwind e Node.js',
      'Implementação de sistemas de segurança e ERP',
      'Criação de conteúdo para redes sociais e campanhas de marketing digital',
      'Gerenciamento de projetos com ferramentas como Corel Draw e Canva',
    ],
  },
  {
    title: 'Auxiliar de Faturamento',
    company: 'Loja Lampadinha',
    period: 'Março 2024 - Maio 2024',
    highlights: [
      'Domínio do sistema Winthor para emissão de notas fiscais',
      'Suporte de TI e resolução de problemas técnicos',
      'Atendimento ao público e desenvolvimento de habilidades de comunicação',
      'Organização e gestão de documentos da filial',
    ],
  },
  {
    title: 'Auxiliar Administrativo',
    company: 'Fábrica da Vivara (CONIPA)',
    period: 'Agosto 2022 - Novembro 2023',
    highlights: [
      'Suporte a projetos em fase de testes com foco em organização e controle de produção',
      'Criação e manutenção de planilhas de registros de ordens de produção',
      'Experiência prática em acabamento de joias e lapidação de gemas',
    ],
  },
];

const education = {
  current: 'Graduando em Análise e Desenvolvimento de Sistemas - UNINASSAU',
  certifications: [
    { name: 'Capacitação Administrativa', hours: 400, year: 2023, organization: 'ITEMM' },
    { name: 'Imersão Inteligência Artificial', year: 2024, organization: 'Alura' },
    { name: 'Excel Avançado', hours: 12, year: 2023, organization: 'ITEMM' },
    { name: 'Programação Neurolinguística', hours: 10, year: 2023, organization: 'ITEMM' },
    { name: 'Gestão de Carreira', hours: 7, year: 2023, organization: 'ITEMM' },
    { name: 'Educação Financeira', hours: 3, year: 2023, organization: 'ITEMM' },
    { name: 'Pacote Office', hours: 6, year: 2023, organization: 'ITEMM' },
    { name: 'Lógica Algorítmica em C', year: 2024, organization: 'Cisco Academy' },
    { name: 'Curso de Inglês', year: 2024, organization: 'APRENDA MAIS MEC' },
    { name: 'Jornada Python', hours: 8, year: 2024, organization: 'Hashtag' },
    { name: 'Imersão Dev', year: 2024, organization: 'Alura' },
  ],
};

const Card1 = () => {
  const [activeSection, setActiveSection] = useState('experience');

  const tabs = [
    { id: 'experience', label: 'Experiência', icon: Briefcase },
    { id: 'education', label: 'Educação', icon: GraduationCap },
    { id: 'skills', label: 'Habilidades', icon: Cpu },
  ];

  return (
    <PageWrapper>
      <ResumeContainer>
        {/* Cabeçalho do Currículo */}
        <HeaderCard>
          
            <RoleTag>{personalInfo.role}</RoleTag>
            <FullName>{personalInfo.name}</FullName>
            <AgeText>{personalInfo.age} anos</AgeText>
          

          <ContactList>
            {personalInfo.contacts.map((item) => {
              const IconComponent = item.icon;
              return (
                <ContactItem key={item.id}>
                  <MiniIconWell>
                    <IconComponent size={15} />
                  </MiniIconWell>
                  {item.href ? (
                    <ContactLink
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                    >
                      {item.label}
                    </ContactLink>
                  ) : (
                    <ContactSpan>{item.label}</ContactSpan>
                  )}
                </ContactItem>
              );
            })}
          </ContactList>
        </HeaderCard>

        {/* Navegação por Abas Neumórficas */}
        <TabsBar role="tablist" aria-label="Seções do currículo">
          {tabs.map((tab) => {
            const IconComponent = tab.icon;
            const isActive = activeSection === tab.id;
            return (
              <TabButton
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                $active={isActive}
                onClick={() => setActiveSection(tab.id)}
              >
                <IconComponent size={18} />
                <span>{tab.label}</span>
              </TabButton>
            );
          })}
        </TabsBar>

        {/* Conteúdo da Aba Selecionada */}
        <ContentArea role="tabpanel">
          {activeSection === 'experience' && (
            <SectionStack>
              <SectionHeading>
                <Briefcase size={22} />
                <span>Experiência Profissional</span>
              </SectionHeading>

              {experiences.map((exp) => (
                <ItemCard key={`${exp.company}-${exp.title}`}>
                  <ItemTop>
                    <ItemTitle>{exp.title}</ItemTitle>
                    <PeriodBadge>{exp.period}</PeriodBadge>
                  </ItemTop>
                  <CompanyName>{exp.company}</CompanyName>
                  <BulletList>
                    {exp.highlights.map((highlight, idx) => (
                      <li key={idx}>{highlight}</li>
                    ))}
                  </BulletList>
                </ItemCard>
              ))}
            </SectionStack>
          )}

          {activeSection === 'education' && (
            <SectionStack>
              <SectionHeading>
                <GraduationCap size={22} />
                <span>Formação & Certificações</span>
              </SectionHeading>

              <ItemCard>
                <ItemTop>
                  <ItemTitle>Formação Acadêmica Atual</ItemTitle>
                  <PeriodBadge>Em andamento</PeriodBadge>
                </ItemTop>
                <CompanyName>{education.current}</CompanyName>
              </ItemCard>

              <ItemCard>
                <SubHeading>
                  <Award size={19} />
                  <span>Certificações e Cursos</span>
                </SubHeading>
                <CertGrid>
                  {education.certifications.map((cert) => (
                    <CertTile key={`${cert.name}-${cert.organization}`}>
                      <CertTitle>{cert.name}</CertTitle>
                      <CertMeta>
                        <span>
                          {cert.organization} • {cert.year}
                        </span>
                        {cert.hours && <HoursChip>{cert.hours}h</HoursChip>}
                      </CertMeta>
                    </CertTile>
                  ))}
                </CertGrid>
              </ItemCard>
            </SectionStack>
          )}

          {activeSection === 'skills' && (
            <SectionStack>
              <SectionHeading>
                <Cpu size={22} />
                <span>Habilidades & Idiomas</span>
              </SectionHeading>

              <ItemCard>
                <SubHeading>Competências Técnicas e Comportamentais</SubHeading>
                <SkillsWrap>
                  {skills.map((skill) => (
                    <SkillTag key={skill}>{skill}</SkillTag>
                  ))}
                </SkillsWrap>
              </ItemCard>

              <ItemCard>
                <SubHeading>
                  <Globe size={19} />
                  <span>Idiomas</span>
                </SubHeading>
                <LangGrid>
                  {languages.map((lang) => (
                    <LangTile key={lang.language}>
                      <strong>{lang.language}</strong>
                      <span>{lang.level}</span>
                    </LangTile>
                  ))}
                </LangGrid>
              </ItemCard>
            </SectionStack>
          )}
        </ContentArea>
      </ResumeContainer>
    </PageWrapper>
  );
};

export default Card1;

/* ==================== STYLED COMPONENTS ==================== */

const PageWrapper = styled.section`
  width: 100%;
  min-height: 100vh;
  background-color: ${theme.bg};
  padding: 3rem 1.25rem 5rem;
  box-sizing: border-box;
`;

const ResumeContainer = styled.div`
  max-width: 980px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const HeaderCard = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 2rem;
  padding: clamp(1.75rem, 3.5vw, 2.5rem);
  border-radius: 30px;
  background-color: ${theme.bg};
  box-shadow: 12px 12px 24px ${theme.shadowDark}, -12px -12px 24px ${theme.shadowLight};

  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
  }
`;

const IdentityBlock = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;

  @media (max-width: 768px) {
    align-items: center;
  }
`;

const RoleTag = styled.span`
  font-size: 0.82rem;
  font-weight: 800;
  color: ${theme.accent};
  padding: 0.4rem 1rem;
  border-radius: 9999px;
  background-color: ${theme.bg};
  box-shadow: 4px 4px 8px ${theme.shadowDark}, -4px -4px 8px ${theme.shadowLight};
  margin-bottom: 0.85rem;
`;

const FullName = styled.h1`
  font-size: clamp(1.7rem, 3vw, 2.3rem);
  font-weight: 800;
  color: ${theme.text};
  margin: 0 0 0.35rem;
  letter-spacing: -0.02em;
`;

const AgeText = styled.p`
  font-size: 0.95rem;
  font-weight: 600;
  color: ${theme.textMuted};
  margin: 0;
`;

const ContactList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
`;

const ContactItem = styled.li`
  display: flex;
  align-items: center;
  gap: 0.65rem;
  font-size: 0.88rem;
  font-weight: 600;
  color: ${theme.text};

  @media (max-width: 768px) {
    justify-content: center;
  }
`;

const MiniIconWell = styled.span`
  width: 30px;
  height: 30px;
  border-radius: 10px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: ${theme.bg};
  color: ${theme.accent};
  box-shadow: inset 2px 2px 5px ${theme.shadowDark}, inset -2px -2px 5px ${theme.shadowLight};
`;

const ContactLink = styled.a`
  color: ${theme.text};
  text-decoration: none;
  transition: color 0.2s ease;

  &:hover {
    color: ${theme.accent};
    text-decoration: underline;
  }
`;

const ContactSpan = styled.span`
  color: ${theme.textMuted};
`;

const TabsBar = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  padding: 0.75rem;
  border-radius: 22px;
  background-color: ${theme.bg};
  box-shadow: inset 5px 5px 10px ${theme.shadowDark}, inset -5px -5px 10px ${theme.shadowLight};

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

const TabButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  border: none;
  padding: 0.85rem 1.25rem;
  border-radius: 16px;
  font-size: 0.95rem;
  font-weight: 800;
  cursor: pointer;
  background-color: ${theme.bg};
  color: ${({ $active }) => ($active ? theme.accent : theme.textMuted)};
  box-shadow: ${({ $active }) =>
    $active
      ? `5px 5px 10px ${theme.shadowDark}, -5px -5px 10px ${theme.shadowLight}`
      : 'none'};
  transition: all 0.2s ease;

  &:hover {
    color: ${theme.accent};
  }

  &:focus-visible {
    outline: 2px solid ${theme.accent};
    outline-offset: 2px;
  }
`;

const ContentArea = styled.main`
  width: 100%;
`;

const SectionStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const SectionHeading = styled.h2`
  display: flex;
  align-items: center;
  gap: 0.65rem;
  font-size: 1.35rem;
  font-weight: 800;
  color: ${theme.text};
  margin: 0 0 0.25rem;

  svg {
    color: ${theme.accent};
  }
`;

const SubHeading = styled.h3`
  display: flex;
  align-items: center;
  gap: 0.55rem;
  font-size: 1.08rem;
  font-weight: 800;
  color: ${theme.text};
  margin: 0 0 1.15rem;

  svg {
    color: ${theme.accent};
  }
`;

const ItemCard = styled.article`
  padding: clamp(1.35rem, 3vw, 1.85rem);
  border-radius: 26px;
  background-color: ${theme.bg};
  box-shadow: 9px 9px 18px ${theme.shadowDark}, -9px -9px 18px ${theme.shadowLight};
  transition: transform 0.25s ease;

  &:hover {
    transform: translateY(-3px);
  }
`;

const ItemTop = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.65rem;
  margin-bottom: 0.45rem;
`;

const ItemTitle = styled.h3`
  font-size: 1.15rem;
  font-weight: 800;
  color: ${theme.text};
  margin: 0;
`;

const PeriodBadge = styled.span`
  font-size: 0.78rem;
  font-weight: 700;
  color: ${theme.accent};
  padding: 0.35rem 0.9rem;
  border-radius: 9999px;
  background-color: ${theme.bg};
  box-shadow: inset 3px 3px 6px ${theme.shadowDark}, inset -3px -3px 6px ${theme.shadowLight};
`;

const CompanyName = styled.p`
  font-size: 0.95rem;
  font-weight: 700;
  color: ${theme.textMuted};
  margin: 0 0 1rem;
`;

const BulletList = styled.ul`
  margin: 0;
  padding-left: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  color: ${theme.text};
  font-size: 0.94rem;
  line-height: 1.6;

  li::marker {
    color: ${theme.accent};
  }
`;

const CertGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1rem;
`;

const CertTile = styled.div`
  padding: 1rem 1.15rem;
  border-radius: 18px;
  background-color: ${theme.bg};
  box-shadow: inset 4px 4px 8px ${theme.shadowDark}, inset -4px -4px 8px ${theme.shadowLight};
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 0.45rem;
`;

const CertTitle = styled.strong`
  font-size: 0.92rem;
  font-weight: 700;
  color: ${theme.text};
`;

const CertMeta = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.78rem;
  font-weight: 600;
  color: ${theme.textMuted};
`;

const HoursChip = styled.span`
  color: ${theme.accent};
  font-weight: 800;
`;

const SkillsWrap = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
`;

const SkillTag = styled.span`
  font-size: 0.86rem;
  font-weight: 700;
  color: ${theme.text};
  padding: 0.55rem 1.1rem;
  border-radius: 9999px;
  background-color: ${theme.bg};
  box-shadow: 4px 4px 8px ${theme.shadowDark}, -4px -4px 8px ${theme.shadowLight};
  transition: color 0.2s ease, transform 0.2s ease;

  &:hover {
    color: ${theme.accent};
    transform: translateY(-2px);
  }
`;

const LangGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
`;

const LangTile = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.95rem 1.25rem;
  border-radius: 18px;
  background-color: ${theme.bg};
  box-shadow: inset 4px 4px 8px ${theme.shadowDark}, inset -4px -4px 8px ${theme.shadowLight};

  strong {
    font-size: 0.95rem;
    color: ${theme.text};
  }

  span {
    font-size: 0.82rem;
    font-weight: 700;
    color: ${theme.accent};
  }
`;
