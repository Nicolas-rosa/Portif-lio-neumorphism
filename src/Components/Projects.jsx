import React, { useState } from 'react';
import styled from 'styled-components';
import {
  Search,
  Filter,
  Github,
  ExternalLink,
  Star,
  FolderGit2,
} from 'lucide-react';

const theme = {
  bg: '#e0e5ec',
  text: '#334155',
  textMuted: '#64748b',
  accent: '#3b82f6',
  starActive: '#f59e0b',
  shadowLight: '#ffffff',
  shadowDark: '#a3b1c6',
};

const projects = [
  {
    title: 'CadastroRpg',
    description:
      'API REST desenvolvida com Java e Spring Boot para cadastro de personagens, itens, mobs e NPCs de RPG, utilizando PostgreSQL em contêiner Docker e arquitetura em camadas.',
    imageUrl: 'https://placehold.co',
    imageAlt: 'CadastroRpg API Preview',
    rating: 5,
    siteUrl: null,
    repoUrl: 'https://github.com',
    techs: ['java', 'spring', 'postgresql', 'docker'],
    tags: ['Java', 'Spring Boot', 'API REST', 'Docker'],
  },
    {
    title: 'Your-Virtual-Buddy',
    description:
      'Companheiro virtual com criatura 3D peluda em Three.js: emoções, sons sintetizados, língua própria com legenda e personalização. Fase 1 de um projeto com IA local (Ollama).',
    imageUrl: 'https://placehold.co',
    imageAlt: 'CadastroRpg API Preview',
    rating: 5,
    siteUrl: 'https://your-virtual-buddy.vercel.app/',
    repoUrl: 'https://github.com',
    techs: ['javascript'],
    tags: ['game', 'Web', 'API REST'],
  },
  {
    title: 'RPG MASTER',
    description:
      'SPA desenvolvida com React e Vite para jogadores de Dungeons & Dragons (D&D) criarem e personalizarem seus personagens, com SSG e otimização de SEO.',
    imageUrl: 'https://placehold.co',
    imageAlt: 'RPG MASTER Screenshot',
    rating: 5,
    siteUrl: 'https://rpg-master.vercel.app/',
    repoUrl: 'https://github.com',
    techs: ['react', 'javascript'],
    tags: ['React', 'RPG', 'D&D', 'Web'],
  },
  {
    title: 'FreeDownloader',
    description:
      'Aplicação web desenvolvida com Python e Flask integrada ao yt-dlp, hospedada na Vercel com diagnóstico e monitoramento de falhas em produção por análise de logs.',
    imageUrl: 'https://placehold.co',
    imageAlt: 'FreeDownloader Screenshot',
    rating: 5,
    siteUrl: 'https://free-downloader-teal.vercel.app/',
    repoUrl: 'https://github.com',
    techs: ['python', 'flask'],
    tags: ['Python', 'Flask', 'Web'],
  },
  {
    title: 'Plataforma de E-books (ADS)',
    description:
      'Plataforma desenvolvida em React, Vite e Tailwind CSS para disponibilização de e-books de empreendedorismo, entregue e publicada em tempo recorde na Vercel.',
    imageUrl: 'https://placehold.co',
    imageAlt: 'Projeto Extensão Screenshot',
    rating: 5,
    siteUrl: 'https://projeto-extens-o-ten.vercel.app/',
    repoUrl: 'https://github.com',
    techs: ['react', 'tailwind'],
    tags: ['React', 'Tailwind', 'E-books', 'Web'],
  },
  {
    title: 'Prisma - Recomendação de Filmes',
    description:
      'Aplicação web criada na Imersão Alura que recomenda filmes com base em ator, gênero ou título pesquisado pelo usuário.',
    imageUrl: 'https://placehold.co',
    imageAlt: 'Prisma Screenshot',
    rating: 5,
    siteUrl: null,
    repoUrl: 'https://github.com',
    techs: ['react', 'javascript'],
    tags: ['React', 'JavaScript', 'Web'],
  },
  {
    title: 'Gerador de Certificados',
    description:
      'Sistema que gera certificados personalizados automaticamente a partir de planilhas Excel do usuário, agilizando a emissão de documentos.',
    imageUrl: 'https://placehold.co',
    imageAlt: 'Gerador de Certificados Screenshot',
    rating: 4,
    siteUrl: null,
    repoUrl: 'https://github.com',
    techs: ['python', 'javascript', 'css'],
    tags: ['Python', 'JavaScript', 'Automação'],
  },
  {
    title: 'Buscar CEP',
    description:
      'Aplicação Java para consulta de CEPs via web service, retornando o endereço completo por meio de leitura XML/dom4j.',
    imageUrl: 'https://placehold.co',
    imageAlt: 'Buscar CEP Screenshot',
    rating: 4,
    siteUrl: null,
    repoUrl: 'https://github.com',
    techs: ['java'],
    tags: ['Java', 'API REST'],
  },
  {
    title: 'Cadastro CRUD',
    description:
      'Sistema web de gerenciamento de usuários com visual inspirado em terminais retrô, oferecendo operações completas de criação, leitura, edição e exclusão.',
    imageUrl: 'https://placehold.co',
    imageAlt: 'Cadastro CRUD Screenshot',
    rating: 4,
    siteUrl: null,
    repoUrl: 'https://github.com',
    techs: ['php'],
    tags: ['PHP', 'CRUD', 'Web'],
  },
  {
    title: 'Pokedex',
    description:
      'Aplicação web interativa em JavaScript consumindo dados de Pokémon com listagem e exibição de atributos.',
    imageUrl: 'https://placehold.co',
    imageAlt: 'Pokedex Screenshot',
    rating: 4,
    siteUrl: null,
    repoUrl: 'https://github.com',
    techs: ['javascript', 'css'],
    tags: ['JavaScript', 'Web'],
  },
];

const techLabels = {
  java: 'Java',
  spring: 'Spring',
  postgresql: 'PostgreSQL',
  docker: 'Docker',
  python: 'Python',
  flask: 'Flask',
  react: 'React',
  javascript: 'JS',
  tailwind: 'Tailwind',
  php: 'PHP',
  css: 'CSS3',
};

function StarRating({ rating }) {
  return (
    <RatingRow aria-label={`Avaliação ${rating} de 5 estrelas`}>
      {Array.from({ length: 5 }, (_, index) => {
        const filled = index < rating;
        return (
          <Star
            key={index}
            size={15}
            fill={filled ? theme.starActive : 'none'}
            color={filled ? theme.starActive : theme.textMuted}
          />
        );
      })}
    </RatingRow>
  );
}

function ProjectCard({ project }) {
  return (
    <CardArticle>
      <ImageFrame>
        <CoverPlaceholder>
          <FolderGit2 size={34} />
          <span>{project.title}</span>
        </CoverPlaceholder>
      </ImageFrame>

      <CardBody>
        <CardHeader>
          <ProjectTitle>{project.title}</ProjectTitle>
          <StarRating rating={project.rating} />
        </CardHeader>

        <ProjectDescription>{project.description}</ProjectDescription>

        <TechsRow>
          {project.techs.map((tech) => {
            const label = techLabels[tech.toLowerCase()] || tech;
            return <TechBadge key={tech}>{label}</TechBadge>;
          })}
        </TechsRow>

        <TagsRow>
          {project.tags.map((tag) => (
            <TagChip key={tag}>#{tag}</TagChip>
          ))}
        </TagsRow>

        <ActionsRow>
          {project.repoUrl && (
            <ActionButton
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={16} />
              <span>Repositório</span>
            </ActionButton>
          )}
          {project.siteUrl && (
            <ActionButton
              href={project.siteUrl}
              target="_blank"
              rel="noopener noreferrer"
              $primary
            >
              <ExternalLink size={16} />
              <span>Ver Online</span>
            </ActionButton>
          )}
        </ActionsRow>
      </CardBody>
    </CardArticle>
  );
}


function AppProject() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState('');

  const allTags = [...new Set(projects.flatMap((project) => project.tags))];

  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTag = selectedTag === '' || project.tags.includes(selectedTag);
    return matchesSearch && matchesTag;
  });

  return (
    <PageWrapper>
      <Container>
        <SectionHeader>
          <HeaderBadge>
            <FolderGit2 size={16} />
            <span>Portfólio Técnico</span>
          </HeaderBadge>
          <MainTitle>Meus Projetos</MainTitle>
          <SubTitle>
            Aplicações desenvolvidas em Java, Spring Boot, React, Python e automações
          </SubTitle>
        </SectionHeader>

        <FiltersBar>
          <SearchWell>
            <Search size={18} />
            <SearchInput
              type="text"
              placeholder="Buscar projeto por nome ou tecnologia..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </SearchWell>

          <SelectWell>
            <Filter size={17} />
            <TagSelect
              value={selectedTag}
              onChange={(e) => setSelectedTag(e.target.value)}
              aria-label="Filtrar por tecnologia"
            >
              <option value="">Todas as tags</option>
              {allTags.map((tag) => (
                <option key={tag} value={tag}>
                  {tag}
                </option>
              ))}
            </TagSelect>
          </SelectWell>
 </FiltersBar>

        {filteredProjects.length > 0 ? (
          <ProjectsGrid>
            {filteredProjects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </ProjectsGrid>
        ) : (
          <EmptyState>
            Nenhum projeto encontrado para os filtros selecionados.
          </EmptyState>
        )}
      </Container>
    </PageWrapper>
  );
}

export default AppProject;

/* ==================== STYLED COMPONENTS ==================== */

const PageWrapper = styled.section`
  width: 100%;
  min-height: 100vh;
  background-color: ${theme.bg};
  padding: 3rem 1.25rem 5rem;
  box-sizing: border-box;

  @media (max-width: 640px) {
    padding: 2rem 0.75rem 3.5rem;
  }
`;

const Container = styled.div`
  max-width: 1120px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 2.25rem;

  @media (max-width: 640px) {
    gap: 1.5rem;
  }
`;

const SectionHeader = styled.header`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.65rem;
`;

const HeaderBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.82rem;
  font-weight: 800;
  color: ${theme.accent};
  padding: 0.45rem 1.1rem;
  border-radius: 9999px;
  background-color: ${theme.bg};
  box-shadow: 4px 4px 8px ${theme.shadowDark}, -4px -4px 8px ${theme.shadowLight};
`;

const MainTitle = styled.h1`
  font-size: clamp(1.7rem, 3.5vw, 2.5rem);
  font-weight: 800;
  color: ${theme.text};
  margin: 0.25rem 0 0;
  letter-spacing: -0.02em;
`;

const SubTitle = styled.p`
  font-size: 0.96rem;
  font-weight: 500;
  color: ${theme.textMuted};
  margin: 0;
  max-width: 580px;

  @media (max-width: 640px) {
    font-size: 0.85rem;
  }
`;

const FiltersBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1.25rem;

  @media (max-width: 640px) {
    gap: 0.75rem;
  }
`;

const SearchWell = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex: 1;
  min-width: 240px;
  max-width: 480px;
  padding: 0.85rem 1.25rem;
  border-radius: 18px;
  background-color: ${theme.bg};
  color: ${theme.textMuted};
  box-shadow: inset 4px 4px 8px ${theme.shadowDark}, inset -4px -4px 8px ${theme.shadowLight};

  &:focus-within {
    color: ${theme.accent};
  }

  @media (max-width: 640px) {
    min-width: 100%;
    padding: 0.7rem 1rem;
  }
`;

const SearchInput = styled.input`
  width: 100%;
  border: none;
  outline: none;
  background: transparent;
  font-size: 0.92rem;
  font-weight: 600;
  color: ${theme.text};

  &::placeholder {
    color: ${theme.textMuted};
    font-weight: 500;
  }
`;

const SelectWell = styled.div`
  display: flex;
  align-items: center;
  gap: 0.65rem;
  min-width: 200px;
  padding: 0.85rem 1.2rem;
  border-radius: 18px;
  background-color: ${theme.bg};
  color: ${theme.accent};
  box-shadow: 5px 5px 10px ${theme.shadowDark}, -5px -5px 10px ${theme.shadowLight};

  @media (max-width: 640px) {
    width: 100%;
    padding: 0.7rem 1rem;
  }
`;

const TagSelect = styled.select`
  width: 100%;
  border: none;
  outline: none;
  background: transparent;
  font-size: 0.92rem;
  font-weight: 700;
  color: ${theme.text};
  cursor: pointer;

  option {
    background-color: ${theme.bg};
    color: ${theme.text};
  }
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
  gap: 2rem;

  @media (max-width: 640px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.75rem;
  }
`;

const CardArticle = styled.article`
  display: flex;
  flex-direction: column;
  border-radius: 26px;
  padding: 1.25rem;
  background-color: ${theme.bg};
  box-shadow: 10px 10px 20px ${theme.shadowDark}, -10px -10px 20px ${theme.shadowLight};
  transition: transform 0.25s ease;
  min-width: 0;

  &:hover {
    transform: translateY(-4px);
  }

  @media (max-width: 640px) {
    border-radius: 18px;
    padding: 0.7rem;
    box-shadow: 5px 5px 10px ${theme.shadowDark}, -5px -5px 10px ${theme.shadowLight};
  }
`;

const ImageFrame = styled.div`
  width: 100%;
  height: 175px;
  border-radius: 18px;
  overflow: hidden;
  padding: 0.4rem;
  box-sizing: border-box;
  background-color: ${theme.bg};
  box-shadow: inset 3px 3px 6px ${theme.shadowDark}, inset -3px -3px 6px ${theme.shadowLight};

  @media (max-width: 640px) {
    height: 105px;
    border-radius: 12px;
    padding: 0.25rem;
  }
`;

const CoverPlaceholder = styled.div`
  width: 100%;
  height: 100%;
  border-radius: 14px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  background-color: ${theme.bg};
  color: ${theme.accent};
  font-size: 1.05rem;
  font-weight: 800;
  letter-spacing: -0.01em;
  text-align: center;
  padding: 0 0.75rem;
  box-sizing: border-box;

  @media (max-width: 640px) {
    font-size: 0.78rem;
    gap: 0.3rem;
    padding: 0 0.4rem;

    svg {
      width: 22px;
      height: 22px;
    }
  }
`;

const CardBody = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  padding-top: 1.15rem;
  gap: 0.9rem;

  @media (max-width: 640px) {
    padding-top: 0.65rem;
    gap: 0.5rem;
  }
`;

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 0.75rem;

  @media (max-width: 640px) {
    flex-direction: column;
    gap: 0.25rem;
  }
`;

const ProjectTitle = styled.h2`
  font-size: 1.18rem;
  font-weight: 800;
  color: ${theme.text};
  margin: 0;
  line-height: 1.3;

  @media (max-width: 640px) {
    font-size: 0.9rem;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
`;

const RatingRow = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.15rem;
  flex-shrink: 0;
  padding-top: 0.2rem;

  @media (max-width: 640px) {
    padding-top: 0;
    svg {
      width: 12px;
      height: 12px;
    }
  }
`;

const ProjectDescription = styled.p`
  font-size: 0.9rem;
  font-weight: 500;
  line-height: 1.6;
  color: ${theme.textMuted};
  margin: 0;
  flex: 1;

  @media (max-width: 640px) {
    font-size: 0.75rem;
    line-height: 1.4;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
`;

const TechsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;

  @media (max-width: 640px) {
    gap: 0.35rem;
  }
`;

const TechBadge = styled.span`
  padding: 0.35rem 0.75rem;
  border-radius: 10px;
  font-size: 0.75rem;
  font-weight: 800;
  color: ${theme.accent};
  background-color: ${theme.bg};
  box-shadow: 3px 3px 6px ${theme.shadowDark}, -3px -3px 6px ${theme.shadowLight};

  @media (max-width: 640px) {
    padding: 0.2rem 0.45rem;
    border-radius: 7px;
    font-size: 0.65rem;
  }
`;

const TagsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;

  @media (max-width: 640px) {
    display: none;
  }
`;

const TagChip = styled.span`
  font-size: 0.76rem;
  font-weight: 700;
  color: ${theme.textMuted};
  padding: 0.3rem 0.75rem;
  border-radius: 9999px;
  background-color: ${theme.bg};
  box-shadow: inset 2px 2px 4px ${theme.shadowDark}, inset -2px -2px 4px ${theme.shadowLight};
`;

const ActionsRow = styled.div`
  display: flex;
  gap: 0.85rem;
  margin-top: 0.35rem;

  @media (max-width: 640px) {
    flex-direction: column;
    gap: 0.45rem;
    margin-top: 0.25rem;
  }
`;

const ActionButton = styled.a`
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  padding: 0.7rem 1rem;
  border-radius: 14px;
  font-size: 0.85rem;
  font-weight: 800;
  text-decoration: none;
  background-color: ${theme.bg};
  color: ${({ $primary }) => ($primary ? theme.accent : theme.text)};
  box-shadow: 4px 4px 8px ${theme.shadowDark}, -4px -4px 8px ${theme.shadowLight};
  transition: color 0.2s ease, transform 0.2s ease;

  &:hover {
    color: ${theme.accent};
    transform: translateY(-2px);
  }

  @media (max-width: 640px) {
    padding: 0.5rem 0.6rem;
    border-radius: 10px;
    font-size: 0.75rem;
    gap: 0.3rem;

    svg {
      width: 13px;
      height: 13px;
    }
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 2.5rem 1.5rem;
  border-radius: 22px;
  font-size: 0.96rem;
  font-weight: 700;
  color: ${theme.textMuted};
  background-color: ${theme.bg};
  box-shadow: inset 4px 4px 8px ${theme.shadowDark}, inset -4px -4px 8px ${theme.shadowLight};
`;
