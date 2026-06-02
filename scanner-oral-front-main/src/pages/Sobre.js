import React, { useState } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';

const Container = styled.div`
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

const AboutSection = styled.section`
  max-width: 800px;
  margin: 4rem auto;
  padding: 0 1.5rem;
  text-align: justify;
  
  @media (max-width: 768px) {
    margin: 2rem auto;
    padding: 0 1rem;
  }
`;

const AboutContent = styled.div`
  h1 {
    font-size: 2.5rem;
    margin-bottom: 2rem;
    color: #1a1a1a;
    
    @media (max-width: 768px) {
      font-size: 2rem;
    }
    
    @media (max-width: 480px) {
      font-size: 1.5rem;
    }
  }
  
  h1 span {
    color: #0a0099;
  }
`;

const AboutText = styled.div`
  line-height: 1.8;
  color: #6b7280;
  
  h3 {
    margin: 2rem 0 1rem;
    color: #050050;
    font-size: 1.5rem;
    
    @media (max-width: 768px) {
      font-size: 1.3rem;
    }
    
    @media (max-width: 480px) {
      font-size: 1.1rem;
    }
  }
  
  p {
    @media (max-width: 480px) {
      text-align: left;
    }
  }
`;

const ValuesList = styled.ul`
  list-style: none;
  margin: 2rem 0;
  padding: 0;
  
  li {
    margin: 1rem 0;
    position: relative;
    display: inline-block;
    padding-left: 1.5rem;
  }
  
  li:before {
    content: "•";
    color: #0a0099;
    font-size: 1.5rem;
    position: absolute;
    left: 0;
    top: -3px;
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

const Sobre = () => {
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

  const handleHome = () => {
    navigate('/');
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <Container>
      <Nav>
        <Logo>
          <LogoImg src="/image.png" alt="Logo ScanOral" onClick={handleHome} style={{cursor: 'pointer'}} />
        </Logo>
        <NavLinks>
          <li><NavLink onClick={handleHome}>Home</NavLink></li>
          <li><NavLink>Sobre</NavLink></li>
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
            <li><MobileNavLink onClick={handleHome}>Home</MobileNavLink></li>
            <li><MobileNavLink>Sobre</MobileNavLink></li>
            <li><MobileNavLink href="https://www.instagram.com/scanneroral?igsh=MXRmd3ZjcW9heHByaw==" target="_blank" rel="noopener noreferrer">Contato</MobileNavLink></li>
          </MobileNavLinks>
          <MobileButtonContainer>
            <MobileLoginButton onClick={handleLogin}>Entrar</MobileLoginButton>
            <MobileRegisterButton onClick={handleRegister}>Cadastrar</MobileRegisterButton>
          </MobileButtonContainer>
        </MobileMenu>
      </Nav>

      <AboutSection>
        <AboutContent>
          <h1>Conheça o <span>ScannerOral</span></h1>
          <AboutText>
            <p>Somos uma plataforma dedicada a revolucionar a saúde bucal através de tecnologia avançada de escaneamento intraoral na qual fornecemos um serviço de disponibilização de análises baseadas em
            Inteligência Artificial em cima de imagens enviadas pelo dentista. Nossa visão a longo prazo inclui a evolução contínua do serviço, com
            aprimoramento dos modelos de IA, incluindo a criação de modelos próprios,
            integração com novas tecnologias e ainda a expansão para outras áreas da saúde.
            </p>
            
            <h3>Nossa Missão</h3>
            <p>Democratizar o acesso a tecnologias de escaneamento intraoral, proporcionando precisão e eficiência a preços acessíveis. Melhorando a inspeção da saúde bocal do paciente.</p>
            
            <h3>Valores</h3>
            <ValuesList>
              <li>Inovação contínua</li>
              <li>Ética profissional</li>
              <li>Compromisso com a saúde bucal</li>
            </ValuesList>
          </AboutText>
        </AboutContent>
      </AboutSection>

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
    </Container>
  );
};

export default Sobre;
