import React, { useState } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';

// Estilos baseados no CSS original
const LandingContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  padding: 0 1rem;
  overflow-x: hidden;
  width: 100%;
  box-sizing: border-box;
`;

const Nav = styled.nav`
  padding: 1.5rem 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  position: relative;
`;

const Logo = styled.div`
  font-size: 1.75rem;
  font-weight: 700;
  color: #0a0099;
  display: flex;
  align-items: center;
`;

const LogoImg = styled.img`
  max-width: 260px;
  height: auto;
  width: 90%;
  
  @media (max-width: 768px) {
    max-width: 120px;
  }
  
  @media (max-width: 480px) {
    max-width: 100px;
  }
`;

const NavLinks = styled.ul`
  list-style: none;
  display: flex;
  gap: 2.5rem;
  align-items: center;
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
  flex-direction: column;
  gap: 4px;
  
  @media (max-width: 768px) {
    display: flex;
  }
`;

const HamburgerLine = styled.span`
  width: 25px;
  height: 3px;
  background-color: #0a0099;
  transition: all 0.3s ease;
  transform-origin: center;
  
  ${props => props.isOpen && `
    &:nth-child(1) {
      transform: rotate(45deg) translate(6px, 6px);
    }
    &:nth-child(2) {
      opacity: 0;
    }
    &:nth-child(3) {
      transform: rotate(-45deg) translate(6px, -6px);
    }
  `}
`;

const MobileMenu = styled.div`
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: white;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  border-radius: 0 0 8px 8px;
  padding: 1rem;
  z-index: 1000;
  
  @media (max-width: 768px) {
    display: ${props => props.isOpen ? 'block' : 'none'};
  }
`;

const MobileNavLinks = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin: 0;
  padding: 0;
`;

const MobileNavLink = styled.a`
  font-weight: 500;
  transition: color 0.3s ease;
  cursor: pointer;
  padding: 0.5rem 0;
  border-bottom: 1px solid #f0f0f0;
  
  &:hover {
    color: #0a0099;
  }
  
  &:last-child {
    border-bottom: none;
  }
`;

const MobileButtonContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 1rem;
`;

const MobileButton = styled.button`
  padding: 12px 16px;
  border-radius: 6px;
  text-decoration: none;
  font-weight: bold;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: center;
`;

const MobileLoginButton = styled(MobileButton)`
  background-color: #0a0099;
  color: white;
  
  &:hover {
    background-color: #050050;
  }
`;

const MobileRegisterButton = styled(MobileButton)`
  background-color: transparent;
  border: 2px solid #0a0099;
  color: #0a0099;
  
  &:hover {
    background-color: #0a0099;
    color: white;
  }
`;

const NavLink = styled.a`
  font-weight: 500;
  transition: color 0.3s ease;
  cursor: pointer;
  
  &:hover {
    color: #0a0099;
  }
`;

const Button = styled.button`
  padding: 8px 16px;
  border-radius: 4px;
  text-decoration: none;
  font-weight: bold;
  margin-left: 10px;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
`;

const LoginButton = styled(Button)`
  background-color: #0a0099;
  border: 1px solid #0a0099;
  color: white;
  
  &:hover {
    background-color: #f0f0f0;
    color: #0a0099;
  }
`;

const RegisterButton = styled(Button)`
  background-color: transparent;
  border: 1px solid #ccc;
  color: #333;
  
  &:hover {
    background-color: #050050;
    border-color: #050050;
    color: white;
  }
`;

const Header = styled.header`
  flex: 1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  align-items: center;
  padding: 1.5rem 0;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 3rem;
    text-align: center;
  }
`;

const HeaderContent = styled.div`
  max-width: 500px;
  padding-bottom: 0.5rem;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 1.5rem;
  color: #1a1a1a;
  
  @media (max-width: 768px) {
    font-size: 2rem;
  }
  
  @media (max-width: 480px) {
    font-size: 1.5rem;
  }
`;

const Highlight = styled.span`
  color: #0a0099;
  font-weight: 600;
`;

const Description = styled.p`
  font-size: 1.1rem;
  color: #6b7280;
  margin-bottom: 1.5rem;
  line-height: 1.6;
`;

const ImageContainer = styled.div`
  position: relative;
  text-align: center;
  isolation: isolate;
  height: auto;
  width: 100%;
  overflow: hidden;
  max-width: 100%;
`;

const ImageBg = styled.span`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  height: 450px;
  width: 450px;
  background-color: #0a0099;
  border-radius: 100%;
  z-index: -1;
  
  @media (max-width: 768px) {
    height: 300px;
    width: 300px;
  }
  
  @media (max-width: 480px) {
    height: 250px;
    width: 250px;
  }
`;

const HeaderImage = styled.img`
  width: 100%;
  max-width: 475px;
  
  @media (max-width: 768px) {
    max-width: 350px;
  }
  
  @media (max-width: 480px) {
    max-width: 280px;
  }
`;

const ImageContent = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  padding: 1rem 2rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  text-align: left;
  background-color: white;
  border-radius: 5px;
  box-shadow: 5px 5px 20px rgba(0, 0, 0, 0.2);
  transform: translate(calc(-50% - 12rem), calc(-50% - 8rem));
  max-width: 300px;
  width: auto;
  
  @media (max-width: 768px) {
    transform: translate(calc(-50% - 8rem), calc(-50% - 6rem));
    padding: 0.8rem 1.5rem;
    gap: 0.8rem;
    max-width: 250px;
  }
  
  @media (max-width: 480px) {
    transform: translate(calc(-50% - 5rem), calc(-50% - 4rem));
    padding: 0.6rem 1rem;
    gap: 0.6rem;
    flex-direction: column;
    text-align: center;
    max-width: 200px;
  }
`;

const IconSpan = styled.span`
  padding: 10px 12px;
  font-size: 1.5rem;
  color: #0a0099;
  background-color: #defcf4;
  border-radius: 100%;
`;

const ContentTitle = styled.h4`
  font-size: 1.5rem;
  font-weight: 600;
  color: #1a1a1a;
  
  @media (max-width: 768px) {
    font-size: 1.2rem;
  }
  
  @media (max-width: 480px) {
    font-size: 1rem;
  }
`;

const Footer = styled.footer`
  background-color: #f9fafb;
  padding: 5rem 0 1rem;
  margin-top: 4rem;
`;

const FooterContent = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
    text-align: center;
  }
`;

const FooterLogo = styled.div`
  img {
    max-width: 200px;
    height: auto;
  }
  
  @media (max-width: 768px) {
    display: flex;
    justify-content: center;
  }
  
  @media (max-width: 480px) {
    img {
      max-width: 150px;
    }
  }
`;

const FooterLinks = styled.div`
  ul {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  
  a {
    font-weight: 500;
    transition: color 0.3s ease;
    color: #6b7280;
    cursor: pointer;
    
    &:hover {
      color: #0a0099;
    }
  }
  
  @media (max-width: 768px) {
    ul {
      align-items: center;
    }
  }
`;

const FooterSocial = styled.div`
  display: flex;
  gap: 1.5rem;
  align-items: flex-start;
  
  a {
    font-size: 1.5rem;
    color: #0a0099;
    transition: transform 0.3s ease;
    cursor: pointer;
    
    &:hover {
      transform: translateY(-3px);
    }
  }
  
  @media (max-width: 768px) {
    justify-content: center;
  }
`;

const FooterCopyright = styled.div`
  text-align: center;
  padding: 2rem 0 0;
  margin-top: 2rem;
  border-top: 1px solid rgba(0, 0, 0, 0.1);
  color: #6b7280;
  font-size: 0.9rem;
`;

const LandingPage = () => {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogin = () => {
    navigate('/login');
    setIsMobileMenuOpen(false);
  };

  const handleRegister = () => {
    navigate('/criar-conta');
    setIsMobileMenuOpen(false);
  };

  const handleSobre = () => {
    navigate('/sobre');
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <LandingContainer>
      <Nav>
        <Logo>
          <LogoImg src="/image.png" alt="Logo ScanOral" />
        </Logo>
        <NavLinks>
          <li><NavLink>Home</NavLink></li>
          <li><NavLink onClick={handleSobre}>Sobre</NavLink></li>
          <li><NavLink href="https://www.instagram.com/scanneroral?igsh=MXRmd3ZjcW9heHByaw==" target="_blank" rel="noopener noreferrer">Contato</NavLink></li>
          <li>
            <LoginButton onClick={handleLogin}>Entrar</LoginButton>
          </li>
          <li>
            <RegisterButton onClick={handleRegister}>Cadastrar</RegisterButton>
          </li>
        </NavLinks>
        
        <MobileMenuButton onClick={toggleMobileMenu}>
          <HamburgerLine isOpen={isMobileMenuOpen} />
          <HamburgerLine isOpen={isMobileMenuOpen} />
          <HamburgerLine isOpen={isMobileMenuOpen} />
        </MobileMenuButton>
        
        <MobileMenu isOpen={isMobileMenuOpen}>
          <MobileNavLinks>
            <li><MobileNavLink>Home</MobileNavLink></li>
            <li><MobileNavLink onClick={handleSobre}>Sobre</MobileNavLink></li>
            <li><MobileNavLink href="https://www.instagram.com/scanneroral?igsh=MXRmd3ZjcW9heHByaw==" target="_blank" rel="noopener noreferrer">Contato</MobileNavLink></li>
          </MobileNavLinks>
          <MobileButtonContainer>
            <MobileLoginButton onClick={handleLogin}>Entrar</MobileLoginButton>
            <MobileRegisterButton onClick={handleRegister}>Cadastrar</MobileRegisterButton>
          </MobileButtonContainer>
        </MobileMenu>
      </Nav>
      
      <Header>
        <HeaderContent>
          <Title>Soluções inteligentes para <Highlight>saúde bucal</Highlight></Title>
          <Description>Facilite seus diagnósticos com nossa tecnologia avançada de escaneamento oral</Description>
        </HeaderContent>
        <ImageContainer>
          <ImageBg />
          <HeaderImage src="/dentist.png" alt="header image" />
          <ImageContent>
            <IconSpan>👤</IconSpan>
            <div>
              <ContentTitle>Facilidade nas consultas</ContentTitle>
            </div>
          </ImageContent>
        </ImageContainer>
      </Header>
      
      <Footer>
        <FooterContent>
          <FooterLogo>
            <img src="/image.png" alt="Logo ScanOral" />
          </FooterLogo>
          <FooterLinks>
            <ul>
              <li><NavLink>Termos de Serviço</NavLink></li>
              <li><NavLink>Política de Privacidade</NavLink></li>
              <li><NavLink>FAQ</NavLink></li>
            </ul>
          </FooterLinks>
          <FooterSocial>
            <NavLink>📘</NavLink>
            <NavLink>📷</NavLink>
            <NavLink>💼</NavLink>
          </FooterSocial>
        </FooterContent>
        <FooterCopyright>
          <p>&copy; 2025 ScannerOral. Todos os direitos reservados.</p>
        </FooterCopyright>
      </Footer>
    </LandingContainer>
  );
};

export default LandingPage;
