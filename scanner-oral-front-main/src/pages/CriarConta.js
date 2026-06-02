import React, { useState } from 'react';
import styled from 'styled-components';
import LogoScannerOral from '../assets/Logo-ScannerOral.png';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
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
  max-width: 700px;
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

const SectionTitle = styled.div`
  width: 100%;
  font-weight: 600;
  font-size: 1rem;
  margin-bottom: 0.5rem;
  color: #222;
`;

const Row = styled.div`
  width: 100%;
  display: flex;
  gap: 1rem;
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 0.5rem;
  }
`;

const Field = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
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

export default function CriarConta() {
  const [form, setForm] = useState({
    cnpj: '',
    razao_social: '',
    cep: '',
    logradouro: '',
    cidade: '',
    bairro: '',
    numero: '',
    nome_responsavel: '',
    email_responsavel: '',
    senha_responsavel: ''
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = { ...form, numero: parseInt(form.numero, 10) };
      const response = await api.post(API_CONFIG.ENDPOINTS.REGISTER, payload);
      alert('Cadastro realizado com sucesso!');
      navigate('/');
    } catch (error) {
      if (error.response && error.response.data && error.response.data.detail) {
        alert('Erro: ' + error.response.data.detail);
      } else {
        alert('Erro ao conectar com o servidor.');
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
          <SectionTitle>Dados da empresa:</SectionTitle>
          <Row>
            <Field>
              <Label>Razão Social</Label>
              <Input type="text" name="razao_social" placeholder="Digite sua Razão Social" value={form.razao_social} onChange={handleChange} />
            </Field>
            <Field>
              <Label>CNPJ:</Label>
              <Input type="text" name="cnpj" placeholder="Digite seu CNPJ" value={form.cnpj} onChange={handleChange} />
            </Field>
          </Row>
          <Row>
            <Field>
              <Label>CEP:</Label>
              <Input type="text" name="cep" placeholder="Digite seu CEP" value={form.cep} onChange={handleChange} />
            </Field>
            <Field>
              <Label>Logradouro:</Label>
              <Input type="text" name="logradouro" placeholder="Digite seu Logradouro" value={form.logradouro} onChange={handleChange} />
            </Field>
          </Row>
          <Row>
            <Field>
              <Label>Cidade:</Label>
              <Input type="text" name="cidade" placeholder="Digite sua Cidade" value={form.cidade} onChange={handleChange} />
            </Field>
            <Field>
              <Label>Bairro</Label>
              <Input type="text" name="bairro" placeholder="Digite seu Bairro" value={form.bairro} onChange={handleChange} />
            </Field>
            <Field>
              <Label>Numero:</Label>
              <Input type="text" name="numero" placeholder="Digite seu Número" value={form.numero} onChange={handleChange} />
            </Field>
          </Row>
          <SectionTitle>Dados do Responsável:</SectionTitle>
          <Row>
            <Field>
              <Label>Nome do Responsável:</Label>
              <Input type="text" name="nome_responsavel" placeholder="Digite seu nome" value={form.nome_responsavel} onChange={handleChange} />
            </Field>
            </Row>
            <Row>
            <Field>
              <Label>E-mail:</Label>
              <Input type="email" name="email_responsavel" placeholder="Digite seu e-mail" value={form.email_responsavel} onChange={handleChange} />
            </Field>
            <Field>
              <Label>Senha:</Label>
              <Input type="password" name="senha_responsavel" placeholder="Digite sua senha" value={form.senha_responsavel} onChange={handleChange} />
            </Field>
          </Row>
          <Row>
           {/* <Field>
              <Label>Login:</Label>
              <Input type="text" name="login" placeholder="Digite seu login" value={form.login} onChange={handleChange} />
            </Field>*/}
          </Row>
          <ButtonRow>
            <Button type="button" secondary onClick={() => navigate('/')}>Voltar</Button>
            <Button type="submit" disabled={loading}>{loading ? 'Cadastrando...' : 'Cadastrar'}</Button>
          </ButtonRow>
        </Form>
      </Container>
    </>
  );
} 