import React, { useState, useEffect, useRef } from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHome, faEnvelope, faBriefcase, faFileAlt } from '@fortawesome/free-solid-svg-icons';
import { NavLink } from 'react-router-dom';

// Paleta centralizada (Neumorphism exige fundo e elementos na mesma tonalidade)
const theme = {
  bg: '#e0e5ec',
  text: '#4a5568',
  accent: '#3b82f6',
  shadowLight: '#ffffff',
  shadowDark: '#a3b1c6',
};

const GlobalStyle = createGlobalStyle`
  body {
    background-color: ${theme.bg};
    color: ${theme.text};
    font-size: 16px;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    margin: 0;
    padding: 0;
  }
`;

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const lastScrollY = useRef(0);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Mobile e Tablet (<= 1024px): sempre visível
      if (window.innerWidth <= 1024) {
        setIsHidden(false);
        lastScrollY.current = currentScrollY;
        return;
      }

      // Desktop (> 1024px): recolhe ao descer (após 80px) e reaparece ao subir
      if (currentScrollY > lastScrollY.current && currentScrollY > 80) {
        setIsHidden(true);
      } else if (currentScrollY < lastScrollY.current) {
        setIsHidden(false);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const navItems = [
    { to: '/', icon: faHome, label: 'Home' },
    { to: '/contato', icon: faEnvelope, label: 'Contato' },
    { to: '/portifolio', icon: faBriefcase, label: 'Portfólio' },
    { to: '/curriculo', icon: faFileAlt, label: 'Currículo' },
  ];

  return (
    <>
      <GlobalStyle />
      <StyledHeader $isHidden={isHidden}>
        <NavContainer>
          <LogoPill to="/" onClick={closeMenu}>
            <span>Dev</span>Portfolio
          </LogoPill>

          <HamburgerButton
            onClick={toggleMenu}
            aria-expanded={isMenuOpen}
            aria-label="Alternar menu de navegação"
            $isOpen={isMenuOpen}
          >
            <span />
            <span />
            <span />
          </HamburgerButton>

          <NavMenu $isOpen={isMenuOpen}>
            {navItems.map((item) => (
              <NeuNavLink
                key={item.to}
                to={item.to}
                onClick={closeMenu}
              >
                <FontAwesomeIcon icon={item.icon} />
                <span>{item.label}</span>
              </NeuNavLink>
            ))}
          </NavMenu>
        </NavContainer>
      </StyledHeader>
    </>
  );
};

export default Header;

/* ==================== STYLED COMPONENTS ==================== */

const StyledHeader = styled.header`
  width: 100%;
  background-color: ${theme.bg};
  padding: 1.25rem 2rem;
  box-sizing: border-box;
  position: sticky;
  top: 0;
  z-index: 100;
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  @media (min-width: 1025px) {
    transform: ${({ $isHidden }) => ($isHidden ? 'translateY(-100%)' : 'translateY(0)')};
  }
`;

const NavContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
`;

const LogoPill = styled(NavLink)`
  text-decoration: none;
  font-weight: 800;
  font-size: 1.2rem;
  color: ${theme.text};
  padding: 0.75rem 1.5rem;
  border-radius: 9999px;
  background: ${theme.bg};
  box-shadow: 6px 6px 12px ${theme.shadowDark}, -6px -6px 12px ${theme.shadowLight};
  transition: all 0.2s ease;

  span {
    color: ${theme.accent};
  }

  &:active {
    box-shadow: inset 4px 4px 8px ${theme.shadowDark}, inset -4px -4px 8px ${theme.shadowLight};
  }
`;

const NavMenu = styled.nav`
  display: flex;
  align-items: center;
  gap: 1.25rem;

  @media (max-width: 768px) {
    position: absolute;
    top: calc(100% + 1.25rem);
    left: 0;
    right: 0;
    flex-direction: column;
    background-color: ${theme.bg};
    padding: 1.5rem;
    border-radius: 24px;
    box-shadow: 10px 10px 20px ${theme.shadowDark}, -10px -10px 20px ${theme.shadowLight};
    
    /* Animação fluida de abertura no mobile */
    opacity: ${({ $isOpen }) => ($isOpen ? 1 : 0)};
    visibility: ${({ $isOpen }) => ($isOpen ? 'visible' : 'hidden')};
    transform: ${({ $isOpen }) => ($isOpen ? 'translateY(0)' : 'translateY(-10px)')};
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }
`;

const NeuNavLink = styled(NavLink)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  padding: 0.75rem 1.4rem;
  border-radius: 16px;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.95rem;
  color: ${theme.text};
  background-color: ${theme.bg};
  
  /* Efeito extrudado (relevo) */
  box-shadow: 6px 6px 12px ${theme.shadowDark}, -6px -6px 12px ${theme.shadowLight};
  transition: all 0.2s ease-in-out;

  svg {
    font-size: 1rem;
    transition: color 0.2s ease;
  }

  &:hover {
    color: ${theme.accent};
    transform: translateY(-2px);
  }

  /* Efeito pressionado ao clicar ou quando a rota está ativa */
  &:active,
  &.active {
    color: ${theme.accent};
    transform: translateY(0);
    box-shadow: inset 4px 4px 8px ${theme.shadowDark}, inset -4px -4px 8px ${theme.shadowLight};
  }

  &:focus-visible {
    outline: 2px solid ${theme.accent};
    outline-offset: 3px;
  }

  @media (max-width: 768px) {
    width: 100%;
    padding: 1rem;
  }
`;

const HamburgerButton = styled.button`
  display: none;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 5px;
  width: 48px;
  height: 48px;
  border: none;
  border-radius: 14px;
  background-color: ${theme.bg};
  cursor: pointer;
  box-shadow: ${({ $isOpen }) =>
    $isOpen
      ? `inset 4px 4px 8px ${theme.shadowDark}, inset -4px -4px 8px ${theme.shadowLight}`
      : `6px 6px 12px ${theme.shadowDark}, -6px -6px 12px ${theme.shadowLight}`};
  transition: box-shadow 0.2s ease;

  span {
    display: block;
    width: 22px;
    height: 2.5px;
    background-color: ${theme.text};
    border-radius: 2px;
    transition: all 0.3s ease;
  }

  span:nth-child(1) {
    transform: ${({ $isOpen }) => ($isOpen ? 'translateY(7.5px) rotate(45deg)' : 'none')};
  }
  span:nth-child(2) {
    opacity: ${({ $isOpen }) => ($isOpen ? 0 : 1)};
  }
  span:nth-child(3) {
    transform: ${({ $isOpen }) => ($isOpen ? 'translateY(-7.5px) rotate(-45deg)' : 'none')};
  }

  &:focus-visible {
    outline: 2px solid ${theme.accent};
    outline-offset: 3px;
  }

  @media (max-width: 768px) {
    display: flex;
  }
`;
