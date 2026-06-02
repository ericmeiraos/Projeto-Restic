import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import LogoScannerOral from '../assets/Logo-ScannerOral.png';
import { useNavigate, useSearchParams } from 'react-router-dom';
import api from '../services/api';
import API_CONFIG from '../config/api.config';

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
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 8px 32px rgba(18,0,255,0.10), 0 1.5px 8px rgba(0,0,0,0.07);
  padding: 2.5rem 2.5rem 1.5rem 2.5rem;
  width: 100%;
  max-width: 400px;
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  align-items: center;
  @media (max-width: 768px) {
    padding: 1rem;
    max-width: 98vw;
  }
`;

const LogoImage = styled.img`
  max-width: 100%;
  width: 200px;
  height: auto;
  margin-bottom: 0.5rem;
`;

const Field = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
`;

const Label = styled.label`
  font-weight: 500;
  margin-bottom: 0.3rem;
  color: #222;
  font-size: 0.98rem;
`;

const Input = styled.input`
  padding: 0.6rem 0.9rem;
  border: 1.5px solid #d1d5db;
  border-radius: 8px;
  font-size: 1rem;
  background: #f5f6fa;
  transition: border 0.2s;
  &:focus {
    border: 1.5px solid #1200ff;
    outline: none;
    background: #fff;
  }
`;

const Button = styled.button`
  background: #1200ff;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 0.7rem 1.5rem;
  font-size: 1.05rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s, transform 0.1s;
  width: 100%;
  margin-top: 1rem;
  &:hover {
    background: #0d0099;
    transform: translateY(-2px) scale(1.03);
  }
`;

export default function NovaSenha() {
  const [novaSenha, setNovaSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState("");
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    // Pegar o token da URL
    const tokenFromUrl = searchParams.get('token');
    if (tokenFromUrl) {
      setToken(tokenFromUrl);
    } else {
      alert('Token não encontrado. Acesse o link enviado por e-mail.');
      navigate('/login');
    }
  }, [searchParams, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!novaSenha || !confirmarSenha) {
      alert('Por favor, preencha todos os campos.');
      return;
    }
    
    if (novaSenha !== confirmarSenha) {
      alert('As senhas não coincidem.');
      return;
    }
    
    if (novaSenha.length < 6) {
      alert('A senha deve ter pelo menos 6 caracteres.');
      return;
    }
    
    setLoading(true);
    try {
      const response = await api.post(API_CONFIG.ENDPOINTS.RESET_PASSWORD, null, {
        params: {
          token: token,
          nova_senha: novaSenha
        }
      });
      alert('Senha redefinida com sucesso!');
      navigate('/');
    } catch (error) {
      if (error.response && error.response.data && error.response.data.detail) {
        alert('Erro: ' + error.response.data.detail);
      } else {
        alert('Erro ao redefinir senha.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Background />
      <Container>
        <Form onSubmit={handleSubmit}>
          <LogoImage src={LogoScannerOral} alt="Logo Scanner Oral" />
          <Field>
            <Label>Nova senha:</Label>
            <Input 
              type="password" 
              placeholder="Digite a nova senha" 
              value={novaSenha}
              onChange={(e) => setNovaSenha(e.target.value)}
              required
            />
          </Field>
          <Field>
            <Label>Confirmar nova senha:</Label>
            <Input 
              type="password" 
              placeholder="Digite novamente sua senha" 
              value={confirmarSenha}
              onChange={(e) => setConfirmarSenha(e.target.value)}
              required
            />
          </Field>
          <Button type="submit" disabled={loading}>
            {loading ? 'Salvando...' : 'Salvar'}
          </Button>
        </Form>
      </Container>
    </>
  );
} 