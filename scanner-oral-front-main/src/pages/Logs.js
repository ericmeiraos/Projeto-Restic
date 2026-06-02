import React, { useState } from 'react';
import styled from 'styled-components';

const Container = styled.div`
  padding: 2rem;
  max-width: 1400px;
  margin: 2rem auto;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.07);
`;

const Title = styled.h1`
  color: #333;
  margin: 0 0 2rem 0;
  font-size: 2rem;
  text-align: left;
  max-width: 1400px;
  margin-left: auto;
  margin-right: auto;
`;

const TitleLine = styled.div`
  width: 100%;
  max-width: 1400px;
  height: 2px;
  background: #e0e0e0;
  margin: 0 auto 2rem auto;
`;

const FilterRow = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
`;

const Input = styled.input`
  padding: 0.7rem 1rem;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 1rem;
  min-width: 160px;
`;

const DateInput = styled(Input)`
  min-width: 120px;
`;

const SearchButton = styled.button`
  background: #1200ff;
  color: #fff;
  border: none;
  border-radius: 6px;
  padding: 0.7rem 1.2rem;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
  &:hover {
    background: #0d0099;
  }
`;

const PdfButton = styled.button`
  background: #ff2d2d;
  color: #fff;
  border: none;
  border-radius: 6px;
  padding: 0.7rem 1.2rem;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
  &:hover {
    background: #c82333;
  }
`;

const TableContainer = styled.div`
  overflow-x: auto;
  margin-top: 1.5rem;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const Th = styled.th`
  background: #1200ff;
  color: #fff;
  padding: 1rem 0.7rem;
  text-align: left;
  font-weight: 500;
  font-size: 1.05rem;
`;

const Td = styled.td`
  padding: 1rem 0.7rem;
  border-bottom: 1px solid #f0f0f0;
  font-size: 1rem;
`;

// Exemplo de dados mockados
const mockLogs = [
  { id: 1, log: 'Login realizado', data: '2024-06-01 10:00', tempo: '120ms', endpoint: '/login', params: '-', codigo: 200 },
  { id: 2, log: 'Consulta API', data: '2024-06-01 10:05', tempo: '98ms', endpoint: '/api/data', params: 'id=5', codigo: 200 },
  { id: 3, log: 'Erro de autenticação', data: '2024-06-01 10:10', tempo: '110ms', endpoint: '/api/secure', params: '-', codigo: 401 },
];

export default function Logs() {
  const [busca, setBusca] = useState('');
  const [dataInicio, setDataInicio] = useState('');
  const [dataFim, setDataFim] = useState('');
  const [logs] = useState(mockLogs);

  return (
    <>
      <Title>Logs</Title>
      <TitleLine />
      <Container>
        <FilterRow>
          <Input
            type="text"
            placeholder="Logs"
            value={busca}
            onChange={e => setBusca(e.target.value)}
          />
          <DateInput
            type="date"
            placeholder="Data início"
            value={dataInicio}
            onChange={e => setDataInicio(e.target.value)}
          />
          <DateInput
            type="date"
            placeholder="Data fim"
            value={dataFim}
            onChange={e => setDataFim(e.target.value)}
          />
          <SearchButton>Procurar</SearchButton>
          <PdfButton>Gerar PDF Geral</PdfButton>
        </FilterRow>
        <TableContainer>
          <Table>
            <thead>
              <tr>
                <Th>Nº</Th>
                <Th>Logs</Th>
                <Th>Data/horas</Th>
                <Th>Tempo de resposta</Th>
                <Th>Endpoint</Th>
                <Th>Parâmetros</Th>
                <Th>Código de resposta</Th>
              </tr>
            </thead>
            <tbody>
              {logs.map((item, idx) => (
                <tr key={item.id}>
                  <Td>{idx + 1}</Td>
                  <Td>{item.log}</Td>
                  <Td>{item.data}</Td>
                  <Td>{item.tempo}</Td>
                  <Td>{item.endpoint}</Td>
                  <Td>{item.params}</Td>
                  <Td>{item.codigo}</Td>
                </tr>
              ))}
            </tbody>
          </Table>
        </TableContainer>
      </Container>
    </>
  );
} 