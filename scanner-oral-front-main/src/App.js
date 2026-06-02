import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import GlobalStyle from './components/GlobalStyle';
import LandingPage from './pages/LandingPage';
import Sobre from './pages/Sobre';
import Home from './pages/Home';
import Login from './pages/Login';
import CriarConta from './pages/CriarConta';
import RecuperarSenha from './pages/RecuperarSenha';
import NovaSenha from './pages/NovaSenha';
import Analises from './pages/Analises';
import TesteModelos from './pages/TesteModelos';
import Pagamento from './pages/Pagamento';
import Pagamentos from './pages/Pagamentos';
import Logs from './pages/Logs';
import Notificacao from './pages/Notificacao';
import Documentacao from './pages/Documentacao';
import Suporte from './pages/Suporte';

function App() {
  const isTokenValid = (token) => {
    try {
      const [, payload] = token.split('.');
      const json = JSON.parse(atob(payload));
      if (!json.exp) return false;
      const nowInSeconds = Math.floor(Date.now() / 1000);
      return json.exp > nowInSeconds;
    } catch (_) {
      return false;
    }
  };

  const RequireAuth = ({ children }) => {
    const token = sessionStorage.getItem('token');
    if (!token || !isTokenValid(token)) {
      sessionStorage.removeItem('token');
      sessionStorage.removeItem('tokenType');
      return <Navigate to="/" replace />;
    }
    return children;
  };

  return (
    <ThemeProvider>
      <Router>
        <GlobalStyle />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/login" element={<Login />} />
          <Route path="/criar-conta" element={<CriarConta />} />
          <Route path="/recuperar-senha" element={<RecuperarSenha />} />
          <Route path="/nova-senha" element={<NovaSenha />} />
          <Route path="/home" element={<RequireAuth><Home /></RequireAuth>} />
         {/* <Route path="/notificacao" element={<RequireAuth><Notificacao /></RequireAuth>} />*/}
          <Route path="/analises" element={<RequireAuth><Analises /></RequireAuth>} />
          <Route path="/teste-modelos" element={<RequireAuth><TesteModelos /></RequireAuth>} />
        {/*  <Route path="/pagamento" element={<RequireAuth><Pagamento /></RequireAuth>} />*/}
         {/* <Route path="/pagamentos" element={<RequireAuth><Pagamentos /></RequireAuth>} />*/}
         {/* <Route path="/logs" element={<RequireAuth><Logs /></RequireAuth>} />*/}
          <Route path="/documentacao" element={<RequireAuth><Documentacao /></RequireAuth>} />
         {/* <Route path="/suporte" element={<RequireAuth><Suporte /></RequireAuth>} /> */}
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
