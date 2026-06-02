import React, { useState } from 'react';
import styled from 'styled-components';
import LogoScannerOral from '../assets/Logo-ScannerOral.png';
import { useNavigate } from 'react-router-dom';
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

const InfoText = styled.div`
  width: 100%;
  color: #444;
  font-size: 0.97rem;
  margin-top: 0.3rem;
  margin-bottom: 0.5rem;
`;

const ButtonRow = styled.div`
  width: 100%;
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 1.2rem;
`;

const Button = styled.button`
  background: ${props => props.secondary ? '#888' : '#1200ff'};
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 0.7rem 1.5rem;
  font-size: 1.05rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s, transform 0.1s;
  &:hover {
    background: ${props => props.secondary ? '#666' : '#0d0099'};
    transform: translateY(-2px) scale(1.03);
  }
`;

export default function RecuperarSenha() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      alert('Por favor, digite seu e-mail.');
      return;
    }
    
    setLoading(true);
    try {
      const response = await api.post(API_CONFIG.ENDPOINTS.FORGOT_PASSWORD, null, {
        params: { email: email }
      });
      alert('Instruções enviadas para o e-mail!');
      navigate('/');
    } catch (error) {
      if (error.response && error.response.data && error.response.data.detail) {
        alert('Erro: ' + error.response.data.detail);
      } else {
        alert('Erro ao enviar e-mail de recuperação.');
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
            <Label>E-mail:</Label>
            <Input 
              type="email" 
              placeholder="Digite seu E-mail" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <InfoText>Vamos enviar para seu E-mail um link para redefinir sua senha</InfoText>
          </Field>
          <ButtonRow>
            <Button type="button" onClick={() => navigate('/')}>Voltar</Button>
            <Button type="submit" disabled={loading}>
              {loading ? 'Enviando...' : 'Enviar'}
            </Button>
          </ButtonRow>
        </Form>
      </Container>
    </>
  );
} 