<div align="center">

# <img src="https://em-content.zobj.net/source/microsoft-teams/337/artist-palette_1f3a8.png" width="28" /> Portfólio Neumorphism

### Portfólio pessoal de Nicolas Rosa com interfaces suaves, profundidade e microinterações

[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=111827)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

<br />

<a href="#sobre-o-projeto">
  <img src="https://img.shields.io/badge/Explorar_Projeto-3B82F6?style=for-the-badge&logo=github&logoColor=white" />
</a>
<a href="#-executar-localmente">
  <img src="https://img.shields.io/badge/Executar_Localmente-334155?style=for-the-badge&logo=npm&logoColor=white" />
</a>

</div>

---

## Sobre o projeto

Este portfólio é uma exploração visual inspirada no **neumorphism**: superfícies claras, sombras suaves, estados pressados e componentes com uma sensação tátil.

Construído como uma aplicação React, o projeto reúne apresentação profissional, currículo, projetos, tecnologias e formas de contato em uma navegação simples e responsiva.

<div align="center">

| Interface suave | Navegação fluida | Conteúdo organizado |
|:---:|:---:|:---:|
| Sombras elevadas e cavadas | Menu adaptável para desktop e mobile | Projetos com busca e filtros |

</div>

---

## ✨ Recursos

<table>
  <tr>
    <td width="50%" valign="top">

### 🎨 Experiência neumórfica

- Paleta clara em tons de cinza e azul
- Elementos extrudados e cavados
- Estados de hover, foco e ativo
- Animações sutis e discretas

    </td>
    <td width="50%" valign="top">

### 🧭 Navegação responsiva

- Cabeçalho adaptado para mobile
- Menu hambúrguer e rotas React
- Navegação automática por rota ativa
- Cabeçalho inteligente no desktop

    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">

### 💼 Portfólio técnico

- Catálogo de projetos em cards
- Busca por nome e descrição
- Filtro por tecnologia ou categoria
- Links para demonstrações e repositórios

    </td>
    <td width="50%" valign="top">

### 📱 Experiência adaptável

- Layout preparado para telas menores
- Componentes reorganizados por breakpoint
- Controle de foco e interação acessível
- Interface sem depender de tema escuro

    </td>
  </tr>
</table>

---

## 🧩 Páginas

| Rota | Conteúdo |
|:---|:---|
| `/` | Apresentação principal, atividades, tecnologias e destaques |
| `/portifolio` | Projetos, busca por texto e filtro por tags |
| `/curriculo` | Informações profissionais e trajetória |
| `/contato` | Canais e áreas disponíveis para contato |

---

## 🛠️ Tecnologias

<div align="center">

<img src="https://skillicons.dev/icons?i=react,vite,javascript,html,css,tailwind,styledcomponents&perline=7" alt="Tecnologias principais" />

</div>

| Tecnologia | Utilização no projeto |
|:---|:---|
| **React 18** | Estrutura dos componentes e estado da interface |
| **Vite 5** | Servidor de desenvolvimento e build de produção |
| **React Router 6** | Navegação entre as páginas |
| **styled-components** | Componentes estilizados e tema centralizado |
| **Tailwind CSS 3** | Utilitários de layout e estilização responsiva |
| **Lucide React** | Ícones modernos para projetos e filtros |
| **Font Awesome** | Ícones utilizados na navegação |
| **react-draggable** | Widget arrastável de tecnologias |

---

## 🚀 Executar localmente

### Pré-requisitos

- **Node.js** 18 ou superior
- **npm**

### Instalação

```bash
git clone https://github.com/Nicolas-rosa/Portif-lio-neumorphism.git
cd Portif-lio-neumorphism
npm install
npm run dev
```

A aplicação será exibida pelo Vite. Normalmente, o endereço local é:

```text
http://localhost:5173
```

---

## 📦 Scripts disponíveis

| Comando | Finalidade |
|:---|:---|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera os arquivos otimizados em `dist/` |
| `npm run preview` | Serve localmente a versão de produção |
| `npm run lint` | Executa a análise de código com ESLint |

---

## 📁 Estrutura

```text
src/
├── Components/   # Navegação, cards, projetos e interface reutilizável
├── pages/        # Páginas Home, Portfólio, Currículo e Contato
├── assets/       # Recursos estáticos importados pela aplicação
├── App.jsx       # Rotas e composição principal
├── main.jsx      # Ponto de entrada React
└── index.css     # Estilos globais e classes utilitárias
```

---

## 🎨 Direção visual

A identidade visual combina:

- Fundo principal claro, próximo de `#e0e5ec`
- Sombras claras e escuras para criar relevo
- Azul como cor de destaque
- Bordas arredondadas e estados táteis
- Espaçamento consistente em todas as seções

```css
/* Exemplo de cartão elevado */
box-shadow:
  10px 10px 20px #a3b1c6,
  -10px -10px 20px #ffffff;

/* Exemplo de superfície pressionada */
box-shadow:
  inset 4px 4px 8px #a3b1c6,
  inset -4px -4px 8px #ffffff;
```

---

## 🌐 Acesso ao repositório

<div align="center">

[![GitHub](https://img.shields.io/badge/Repositório-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Nicolas-rosa/Portif-lio-neumorphism)
[![Perfil](https://img.shields.io/badge/Nicolas_Rosa-3B82F6?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Nicolas-rosa)

</div>

---

## Uso e licenciamento

Este projeto foi desenvolvido para fins pessoais e educacionais. Nenhum arquivo de licença foi identificado neste repositório; consulte o proprietário antes de reutilizar partes da identidade visual ou do conteúdo.

<div align="center">

Feito com React e atenção aos detalhes por **Nicolas Rosa**

</div>
