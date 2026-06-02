import React, { useState } from 'react';
import styled from 'styled-components';
import LogoScannerOral from '../assets/Logo-ScannerOral.png';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import api from '../services/api';
import API_CONFIG from '../config/api.config';

// Primeiro definimos todos os componentes estilizados
const Background = styled.div`
  min-height: 100vh;
  width: 100vw;
  background: url('https://www.dentaloffice.com.br/wp-content/uploads/2019/04/fotografia-odontologica-3-1024x576.jpg') no-repeat center center fixed;
  background-size: cover;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 0;
  
  &:after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background: rgba(18,0,255,0.45);
    z-index: 1;
  }

  @media (max-width: 768px) {
    background-attachment: scroll;
  }
`;

const Container = styled.div`
  min-height: 100vh;
  width: 100vw;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  z-index: 2;
  padding: 0.5rem;
`;

const Form = styled.form`
  background: rgba(255,255,255,0.97);
  border-radius: 18px;
  box-shadow: 0 8px 32px rgba(18,0,255,0.10), 0 1.5px 8px rgba(0,0,0,0.07);
  padding: 1rem 2.5rem;
  width: 100%;
  max-width: 450px;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-items: center;
  
  @media (max-width: 768px) {
    padding: 1rem;
    max-width: 90%;
  }

  @media (max-width: 480px) {
    padding: 0.8rem;
    max-width: 95%;
    border-radius: 12px;
  }
`;

const LogoImage = styled.img`
  max-width: 100%;
  width: 220px;
  height: auto;
  margin-bottom: 0.5;
  
  @media (max-width: 480px) {
    width: 200px;
  }
`;

const Label = styled.label`
  font-weight: 500;
  margin-bottom: 0.5rem;
  color: #222;
  font-size: 1rem;
  
  @media (max-width: 480px) {
    font-size: 0.9rem;
  }
`;

const Input = styled.input`
  padding: 0.7rem 1rem;
  border: 1.5px solid #d1d5db;
  border-radius: 8px;
  font-size: 1rem;
  width: 100%;
  background: #f5f6fa;
  transition: border 0.2s;
  
  &:focus {
    border: 1.5px solid #1200ff;
    outline: none;
    background: #fff;
  }
  
  @media (max-width: 480px) {
    padding: 0.6rem 0.9rem;
    font-size: 0.9rem;
  }
`;

const Button = styled.button`
  background: linear-gradient(90deg, #1200ff 60%, #00cfff 100%);
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 0.8rem 1.5rem;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  margin-top: 0.5rem;
  width: 100%;
  box-shadow: 0 2px 8px rgba(18,0,255,0.10);
  transition: background 0.2s, transform 0.1s;
  
  &:hover {
    background: linear-gradient(90deg, #0d0099 60%, #00aaff 100%);
    transform: translateY(-2px) scale(1.03);
  }
  
  @media (max-width: 480px) {
    padding: 0.7rem;
    font-size: 1rem;
  }
`;

const Field = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
`;

const PasswordInputWrapper = styled.div`
  position: relative;
  width: 100%;
  display: flex;
  align-items: center;
`;

const StyledLink = styled.a`
  color: #1200ff;
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: color 0.2s;
  &:hover {
    color: #0d0099;
    text-decoration: underline;
  }
  @media (max-width: 480px) {
    font-size: 0.8rem;
  }
`;

const ToggleIcon = styled.button`
  position: absolute;
  right: 10px;
  background: none;
  border: none;
  cursor: pointer;
  color: #888;
  padding: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &:hover {
    color: #555;
  }
  
  svg {
    width: 18px;
    height: 18px;
  }
`;

// Modal de notificação moderno
const NotificationModal = styled.div`
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: white;
  border-radius: 16px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  padding: 2rem;
  max-width: 400px;
  width: 90%;
  z-index: 1000;
  animation: modalSlideIn 0.3s ease-out;
  
  @keyframes modalSlideIn {
    from {
      opacity: 0;
      transform: translate(-50%, -60%);
    }
    to {
      opacity: 1;
      transform: translate(-50%, -50%);
    }
  }
`;

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  z-index: 999;
  animation: fadeIn 0.2s ease-out;
  
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
`;

const ModalIcon = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
  font-size: 2rem;
  
  &.success {
    background: linear-gradient(135deg, #4CAF50, #45a049);
    color: white;
  }
  
  &.error {
    background: linear-gradient(135deg, #f44336, #d32f2f);
    color: white;
  }
  
  &.warning {
    background: linear-gradient(135deg, #ff9800, #f57c00);
    color: white;
  }
`;

const ModalTitle = styled.h3`
  margin: 0 0 0.5rem 0;
  font-size: 1.3rem;
  font-weight: 600;
  text-align: center;
  color: #333;
`;

const ModalMessage = styled.p`
  margin: 0 0 1.5rem 0;
  font-size: 1rem;
  line-height: 1.5;
  text-align: center;
  color: #666;
  white-space: pre-line;
`;

const ModalButton = styled.button`
  background: linear-gradient(90deg, #1200ff 60%, #00cfff 100%);
  color: white;
  border: none;
  border-radius: 8px;
  padding: 0.8rem 2rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  width: 100%;
  transition: all 0.2s;
  
  &:hover {
    background: linear-gradient(90deg, #0d0099 60%, #00aaff 100%);
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(18, 0, 255, 0.3);
  }
  
  &:active {
    transform: translateY(0);
  }
`;


export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState(null);
  const navigate = useNavigate();

  // Função para mostrar notificação
  const showNotification = (type, title, message) => {
    setNotification({ type, title, message });
  };

  // Função para fechar notificação
  const closeNotification = () => {
    setNotification(null);
  };

  const handleTogglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await api.post(API_CONFIG.ENDPOINTS.LOGIN, {
        email_responsavel: email,
        senha_responsavel: senha,
      });
      
     //console.log('Login response:', response.data);
      
      // Salvar o token de autenticação na sessão
      sessionStorage.setItem('token', response.data.access_token);
      sessionStorage.setItem('tokenType', response.data.token_type);
      
     //console.log('Token salvo:', response.data.access_token);
     //console.log('Token type salvo:', response.data.token_type);
      
      // Redirecionar imediatamente após login bem-sucedido
      navigate('/home');
    } catch (error) {
    //console.error('Erro no login:', error);
      
      // Mensagens de erro mais específicas e amigáveis
      if (error.response) {
        const status = error.response.status;
        const detail = error.response.data?.detail || 'Erro desconhecido';
        
        switch (status) {
          case 401:
            showNotification(
              'error',
              '❌ Credenciais inválidas!',
              'Verifique se seu email e senha estão corretos.\n\nSe esqueceu sua senha, use a opção "Esqueceu a senha?"'
            );
            break;
          case 422:
            showNotification(
              'warning',
              '⚠️ Dados inválidos!',
              'Por favor, verifique se:\n• O email está em formato válido\n• A senha não está vazia'
            );
            break;
          case 500:
            showNotification(
              'error',
              '🔧 Erro interno do servidor!',
              'Estamos enfrentando problemas técnicos.\n\nTente novamente em alguns minutos ou entre em contato com o suporte.'
            );
            break;
          default:
            showNotification(
              'error',
              `❌ Erro ${status}!`,
              `${detail}\n\nTente novamente ou entre em contato com o suporte.`
            );
        }
      } else if (error.request) {
        // Erro de rede/conexão
        showNotification(
          'error',
          '🌐 Erro de conexão!',
          'Verifique sua conexão com a internet e tente novamente.\n\nSe o problema persistir, o servidor pode estar temporariamente indisponível.'
        );
      } else {
        // Erro geral
        showNotification(
          'error',
          '❌ Erro inesperado!',
          'Ocorreu um erro durante o login.\n\nTente novamente ou entre em contato com o suporte.'
        );
      }
    } finally {
      setLoading(false);
    }
  };

  // Função para preencher credenciais de teste
  const fillTestCredentials = () => {
    setEmail('teste@gmail.com');
    setSenha('0101');
  };

  return (
    <>
      <Background />
      <Container>
        <Form onSubmit={handleSubmit}>
          <LogoImage src={LogoScannerOral} alt="Logo Scanner Oral" />
          <Field>
            <Label>Email</Label>
            <Input type="email" placeholder="Digite seu email" required value={email} onChange={e => setEmail(e.target.value)} />
          </Field>
          <Field>
            <Label>Senha</Label>
            <PasswordInputWrapper>
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Digite sua senha"
                required
                value={senha}
                onChange={e => setSenha(e.target.value)}
                style={{ paddingRight: '2.5rem' }}
              />
              <ToggleIcon 
                type="button" 
                onClick={handleTogglePasswordVisibility}
                aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </ToggleIcon>
            </PasswordInputWrapper>
            <RouterLink to="/recuperar-senha" style={{ alignSelf: 'flex-end', marginTop: '1rem', color: '#1200ff', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>Esqueceu a senha?</RouterLink>
            <RouterLink to="/criar-conta" style={{ alignSelf: 'flex-end', marginTop: '0.5rem', color: '#1200ff', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>Criar conta</RouterLink>
            {/*
            <button 
              type="button" 
              onClick={fillTestCredentials}
              style={{ 
                alignSelf: 'flex-end', 
                marginTop: '0.5rem', 
                color: '#1200ff', 
                textDecoration: 'none', 
                fontSize: '0.9rem', 
                fontWeight: 500,
                background: 'none',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              Preencher credenciais de teste
            </button>
            */}
          </Field>
          <Button type="submit" disabled={loading}>{loading ? 'Entrando...' : 'Entrar'}</Button>
        </Form>
      </Container>

      {/* Modal de Notificação */}
      {notification && (
        <ModalOverlay onClick={closeNotification}>
          <NotificationModal onClick={(e) => e.stopPropagation()}>
            <ModalIcon className={notification.type}>
              {notification.type === 'success' && '✓'}
              {notification.type === 'error' && '✕'}
              {notification.type === 'warning' && '⚠'}
            </ModalIcon>
            <ModalTitle>{notification.title}</ModalTitle>
            <ModalMessage>{notification.message}</ModalMessage>
            <ModalButton onClick={closeNotification}>
              {notification.type === 'success' ? 'Continuar' : 'Entendi'}
            </ModalButton>
          </NotificationModal>
        </ModalOverlay>
      )}
    </>
  );
}