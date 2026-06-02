import React from 'react';
import Menu from '../components/Menu';
import { FaUserCircle, FaBell, FaCheck, FaTimes, FaTrash, FaEye, FaEyeSlash } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';

function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState(window.innerWidth <= 768);
  React.useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  return isMobile;
}

const baseStyles = {
  notificacaoContainer: {
    display: 'flex',
    minHeight: '100vh',
    background: '#f5f6fa',
    transition: 'all 0.3s ease',
  },
  notificacaoContainerDark: {
    background: '#1a1a1a',
  },
  mainContent: {
    flex: 1,
    padding: '32px 48px',
    width: '100%',
    boxSizing: 'border-box',
    transition: 'all 0.3s ease',
  },
  mainContentDark: {
    background: '#1a1a1a',
    color: '#ffffff',
  },
  topBar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  topBarTitle: {
    fontSize: '1.6rem',
    fontWeight: 600,
    margin: 0,
    transition: 'color 0.3s ease',
  },
  topBarTitleDark: {
    color: '#ffffff',
  },
  topBarActions: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    marginLeft: 12,
  },
  divider: {
    height: 2,
    background: 'rgba(0,0,0,0.08)',
    border: 'none',
    transition: 'background 0.3s ease',
  },
  dividerDark: {
    background: 'rgba(255,255,255,0.1)',
  },
  filtrosContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: 16,
    marginBottom: 24,
    flexWrap: 'wrap',
  },
  filtroButton: {
    background: '#f0f4f8',
    color: '#222',
    border: 'none',
    borderRadius: 6,
    padding: '8px 16px',
    fontSize: '0.95rem',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  filtroButtonDark: {
    background: '#2d2d2d',
    color: '#ffffff',
  },
  filtroButtonAtivo: {
    background: '#007399',
    color: '#ffffff',
  },
  filtroButtonAtivoDark: {
    background: '#005a7a',
  },
  notificacoesList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
  },
  notificacaoItem: {
    background: '#fff',
    borderRadius: 12,
    padding: '20px 24px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
    border: '1px solid #eee',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
  },
  notificacaoItemDark: {
    background: '#2d2d2d',
    border: '1px solid #404040',
    boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
  },
  notificacaoItemNaoLida: {
    borderLeft: '4px solid #007399',
    background: '#f8f9ff',
  },
  notificacaoItemNaoLidaDark: {
    borderLeft: '4px solid #005a7a',
    background: '#1a1a2e',
  },
  notificacaoHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  notificacaoTitulo: {
    fontSize: '1.1rem',
    fontWeight: 600,
    color: '#222',
    transition: 'color 0.3s ease',
  },
  notificacaoTituloDark: {
    color: '#ffffff',
  },
  notificacaoTituloNaoLida: {
    color: '#007399',
  },
  notificacaoTituloNaoLidaDark: {
    color: '#4fc3f7',
  },
  notificacaoTempo: {
    fontSize: '0.85rem',
    color: '#888',
    transition: 'color 0.3s ease',
  },
  notificacaoTempoDark: {
    color: '#b0b0b0',
  },
  notificacaoDescricao: {
    fontSize: '0.95rem',
    color: '#555',
    lineHeight: 1.5,
    marginBottom: 16,
    transition: 'color 0.3s ease',
  },
  notificacaoDescricaoDark: {
    color: '#cccccc',
  },
  notificacaoAcoes: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  },
  acaoButton: {
    background: 'transparent',
    border: '1px solid #ddd',
    borderRadius: 6,
    padding: '6px 12px',
    fontSize: '0.85rem',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    display: 'flex',
    alignItems: 'center',
    gap: 6,
  },
  acaoButtonDark: {
    border: '1px solid #404040',
    color: '#ffffff',
  },
  acaoButtonHover: {
    background: '#f5f6fa',
    borderColor: '#007399',
  },
  acaoButtonHoverDark: {
    background: '#1a1a1a',
    borderColor: '#005a7a',
  },
  acaoButtonSucesso: {
    borderColor: '#4caf50',
    color: '#4caf50',
  },
  acaoButtonSucessoDark: {
    borderColor: '#66bb6a',
    color: '#66bb6a',
  },
  acaoButtonPerigo: {
    borderColor: '#f44336',
    color: '#f44336',
  },
  acaoButtonPerigoDark: {
    borderColor: '#ef5350',
    color: '#ef5350',
  },
  semNotificacoes: {
    textAlign: 'center',
    padding: '60px 20px',
    color: '#888',
    transition: 'color 0.3s ease',
  },
  semNotificacoesDark: {
    color: '#b0b0b0',
  },
  semNotificacoesIcon: {
    fontSize: '3rem',
    marginBottom: 16,
    opacity: 0.5,
  },
  semNotificacoesTitulo: {
    fontSize: '1.2rem',
    fontWeight: 500,
    marginBottom: 8,
  },
  semNotificacoesDescricao: {
    fontSize: '0.95rem',
    opacity: 0.8,
  },
  badge: {
    background: '#007399',
    color: '#ffffff',
    borderRadius: '50%',
    width: 20,
    height: 20,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.75rem',
    fontWeight: 600,
  },
  badgeDark: {
    background: '#005a7a',
  },
};

const Notificacao = () => {
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const { isDarkMode } = useTheme();
  
  //console.log('Notificacao - isDarkMode:', isDarkMode);
  
  const [filtroAtivo, setFiltroAtivo] = React.useState('todas');
  const [notificacoes, setNotificacoes] = React.useState([
    {
      id: 1,
      titulo: 'API Key Gerada com Sucesso',
      descricao: 'Sua nova API Key foi criada e está pronta para uso. Lembre-se de salvar as credenciais em local seguro.',
      tempo: '2 minutos atrás',
      lida: false,
      tipo: 'sucesso'
    },
    {
      id: 2,
      titulo: 'Pagamento Confirmado',
      descricao: 'O pagamento da sua assinatura foi processado com sucesso. Sua conta está ativa por mais 30 dias.',
      tempo: '1 hora atrás',
      lida: false,
      tipo: 'sucesso'
    },
    {
      id: 3,
      titulo: 'Manutenção Programada',
      descricao: 'Haverá uma manutenção programada no dia 15/12 às 02:00. O serviço ficará indisponível por aproximadamente 2 horas.',
      tempo: '3 horas atrás',
      lida: true,
      tipo: 'info'
    },
    {
      id: 4,
      titulo: 'Limite de Uso Atingido',
      descricao: 'Você atingiu 80% do seu limite mensal de requisições. Considere fazer upgrade do seu plano.',
      tempo: '1 dia atrás',
      lida: true,
      tipo: 'aviso'
    },
    {
      id: 5,
      titulo: 'Nova Funcionalidade Disponível',
      descricao: 'A funcionalidade de análise em lote está agora disponível para usuários Premium. Experimente!',
      tempo: '2 dias atrás',
      lida: true,
      tipo: 'info'
    }
  ]);

  const handleLogout = () => {
    navigate('/login');
  };

  const marcarComoLida = (id) => {
    setNotificacoes(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, lida: true } : notif
      )
    );
  };

  const marcarComoNaoLida = (id) => {
    setNotificacoes(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, lida: false } : notif
      )
    );
  };

  const excluirNotificacao = (id) => {
    setNotificacoes(prev => prev.filter(notif => notif.id !== id));
  };

  const filtrarNotificacoes = (filtro) => {
    setFiltroAtivo(filtro);
  };

  const notificacoesFiltradas = React.useMemo(() => {
    switch (filtroAtivo) {
      case 'nao-lidas':
        return notificacoes.filter(n => !n.lida);
      case 'lidas':
        return notificacoes.filter(n => n.lida);
      case 'sucesso':
        return notificacoes.filter(n => n.tipo === 'sucesso');
      case 'aviso':
        return notificacoes.filter(n => n.tipo === 'aviso');
      case 'info':
        return notificacoes.filter(n => n.tipo === 'info');
      default:
        return notificacoes;
    }
  }, [notificacoes, filtroAtivo]);

  const notificacoesNaoLidas = notificacoes.filter(n => !n.lida).length;

  const styles = {
    notificacaoContainer: {
      ...baseStyles.notificacaoContainer,
      ...(isDarkMode && baseStyles.notificacaoContainerDark),
      display: 'flex',
      minHeight: '100vh',
      width: isMobile ? '100vw' : 'calc(100vw - 240px)',
      flexDirection: isMobile ? 'column' : 'row',
      marginLeft: isMobile ? 0 : 240,
      background: isDarkMode ? '#1a1a1a' : '#f5f6fa',
    },
    mainContent: {
        ...baseStyles.mainContent,
        ...(isDarkMode && baseStyles.mainContentDark),
        padding: isMobile ? '16px 2vw' : '32px 48px',
        minWidth: 0,
        flex: 1,
        background: isDarkMode ? '#1a1a1a' : '#f5f6fa', // fundo que cobre toda a área
      },
      
    topBar: {
      ...baseStyles.topBar,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%',
      marginBottom: isMobile ? 16 : 32,
      flexDirection: 'row',
      minHeight: isMobile ? 48 : undefined,
    },
    topBarTitle: {
      ...baseStyles.topBarTitle,
      ...(isDarkMode && baseStyles.topBarTitleDark),
      fontSize: isMobile ? '1.1rem' : '1.6rem',
      fontWeight: 600,
      margin: 0,
      width: 'auto',
      textAlign: isMobile ? 'left' : 'left',
      flex: 1,
    },
    avatar: {
      ...baseStyles.avatar,
      marginLeft: 12,
      alignSelf: 'center',
      marginRight: isMobile ? 8 : 0,
    },
    divider: {
      ...baseStyles.divider,
      ...(isDarkMode && baseStyles.dividerDark),
      width: isMobile ? 'calc(100% + 4vw)' : 'calc(100% + 96px)',
      margin: isMobile ? '12px -2vw 12px -2vw' : '12px -48px 12px -48px',
    },
    filtrosContainer: {
      ...baseStyles.filtrosContainer,
      display: 'flex',
      alignItems: 'center',
      gap: isMobile ? 8 : 16,
      marginBottom: 24,
      flexWrap: 'wrap',
    },
    filtroButton: {
      ...baseStyles.filtroButton,
      ...(isDarkMode && baseStyles.filtroButtonDark),
      border: 'none',
      borderRadius: 6,
      padding: isMobile ? '6px 12px' : '8px 16px',
      fontSize: isMobile ? '0.9rem' : '0.95rem',
      cursor: 'pointer',
      background: isDarkMode ? '#2d2d2d' : '#f0f4f8',
      color: isDarkMode ? '#ffffff' : '#222',
    },
    filtroButtonAtivo: {
      ...baseStyles.filtroButtonAtivo,
      ...(isDarkMode && baseStyles.filtroButtonAtivoDark),
    },
    notificacoesList: {
      ...baseStyles.notificacoesList,
      display: 'flex',
      flexDirection: 'column',
      gap: isMobile ? 12 : 16,
    },
    notificacaoItem: {
      ...baseStyles.notificacaoItem,
      ...(isDarkMode && baseStyles.notificacaoItemDark),
      borderRadius: 12,
      padding: isMobile ? '16px 20px' : '20px 24px',
      cursor: 'pointer',
      background: isDarkMode ? '#2d2d2d' : '#fff',
      border: isDarkMode ? '1px solid #404040' : '1px solid #eee',
      boxShadow: isDarkMode ? '0 2px 8px rgba(0,0,0,0.2)' : '0 2px 8px rgba(0,0,0,0.04)',
    },
    notificacaoItemNaoLida: {
      ...baseStyles.notificacaoItemNaoLida,
      ...(isDarkMode && baseStyles.notificacaoItemNaoLidaDark),
    },
    notificacaoHeader: {
      ...baseStyles.notificacaoHeader,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 12,
    },
    notificacaoTitulo: {
      ...baseStyles.notificacaoTitulo,
      ...(isDarkMode && baseStyles.notificacaoTituloDark),
      fontSize: isMobile ? '1rem' : '1.1rem',
      fontWeight: 600,
    },
    notificacaoTituloNaoLida: {
      ...baseStyles.notificacaoTituloNaoLida,
      ...(isDarkMode && baseStyles.notificacaoTituloNaoLidaDark),
    },
    notificacaoTempo: {
      ...baseStyles.notificacaoTempo,
      ...(isDarkMode && baseStyles.notificacaoTempoDark),
      fontSize: isMobile ? '0.8rem' : '0.85rem',
    },
    notificacaoDescricao: {
      ...baseStyles.notificacaoDescricao,
      ...(isDarkMode && baseStyles.notificacaoDescricaoDark),
      fontSize: isMobile ? '0.9rem' : '0.95rem',
      lineHeight: 1.5,
      marginBottom: 16,
    },
    notificacaoAcoes: {
      ...baseStyles.notificacaoAcoes,
      display: 'flex',
      alignItems: 'center',
      gap: isMobile ? 8 : 12,
      flexWrap: 'wrap',
    },
    acaoButton: {
      ...baseStyles.acaoButton,
      ...(isDarkMode && baseStyles.acaoButtonDark),
      background: 'transparent',
      borderRadius: 6,
      padding: isMobile ? '5px 10px' : '6px 12px',
      fontSize: isMobile ? '0.8rem' : '0.85rem',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      border: isDarkMode ? '1px solid #404040' : '1px solid #ddd',
      color: isDarkMode ? '#ffffff' : '#222',
    },
    acaoButtonSucesso: {
      ...baseStyles.acaoButtonSucesso,
      ...(isDarkMode && baseStyles.acaoButtonSucessoDark),
    },
    acaoButtonPerigo: {
      ...baseStyles.acaoButtonPerigo,
      ...(isDarkMode && baseStyles.acaoButtonPerigoDark),
    },
    semNotificacoes: {
      ...baseStyles.semNotificacoes,
      ...(isDarkMode && baseStyles.semNotificacoesDark),
      textAlign: 'center',
      padding: isMobile ? '40px 20px' : '60px 20px',
      color: isDarkMode ? '#b0b0b0' : '#888',
    },
    semNotificacoesIcon: {
      ...baseStyles.semNotificacoesIcon,
      fontSize: isMobile ? '2.5rem' : '3rem',
      marginBottom: 16,
      opacity: 0.5,
    },
    semNotificacoesTitulo: {
      ...baseStyles.semNotificacoesTitulo,
      fontSize: isMobile ? '1.1rem' : '1.2rem',
      fontWeight: 500,
      marginBottom: 8,
    },
    semNotificacoesDescricao: {
      ...baseStyles.semNotificacoesDescricao,
      fontSize: isMobile ? '0.9rem' : '0.95rem',
      opacity: 0.8,
    },
    badge: {
      ...baseStyles.badge,
      ...(isDarkMode && baseStyles.badgeDark),
      background: '#007399',
      color: '#ffffff',
      borderRadius: '50%',
      width: 20,
      height: 20,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '0.75rem',
      fontWeight: 600,
    },
  };

  return (
    <div style={styles.notificacaoContainer}>
      <Menu onLogout={handleLogout} />
      <main style={styles.mainContent}>
        <header style={styles.topBar}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <h1 style={styles.topBarTitle}>Notificações</h1>
            {notificacoesNaoLidas > 0 && (
              <div style={styles.badge}>
                {notificacoesNaoLidas}
              </div>
            )}
          </div>
          <div style={styles.avatar}>
            <FaUserCircle size={isMobile ? 26 : 32} />
          </div>
        </header>
        
        <div style={styles.divider} />
        
        <div style={styles.filtrosContainer}>
          <button
            style={{
              ...styles.filtroButton,
              ...(filtroAtivo === 'todas' && styles.filtroButtonAtivo)
            }}
            onClick={() => filtrarNotificacoes('todas')}
          >
            Todas ({notificacoes.length})
          </button>
          <button
            style={{
              ...styles.filtroButton,
              ...(filtroAtivo === 'nao-lidas' && styles.filtroButtonAtivo)
            }}
            onClick={() => filtrarNotificacoes('nao-lidas')}
          >
            Não lidas ({notificacoesNaoLidas})
          </button>
          <button
            style={{
              ...styles.filtroButton,
              ...(filtroAtivo === 'lidas' && styles.filtroButtonAtivo)
            }}
            onClick={() => filtrarNotificacoes('lidas')}
          >
            Lidas ({notificacoes.filter(n => n.lida).length})
          </button>
          <button
            style={{
              ...styles.filtroButton,
              ...(filtroAtivo === 'sucesso' && styles.filtroButtonAtivo)
            }}
            onClick={() => filtrarNotificacoes('sucesso')}
          >
            Sucesso
          </button>
          <button
            style={{
              ...styles.filtroButton,
              ...(filtroAtivo === 'aviso' && styles.filtroButtonAtivo)
            }}
            onClick={() => filtrarNotificacoes('aviso')}
          >
            Avisos
          </button>
          <button
            style={{
              ...styles.filtroButton,
              ...(filtroAtivo === 'info' && styles.filtroButtonAtivo)
            }}
            onClick={() => filtrarNotificacoes('info')}
          >
            Informações
          </button>
        </div>

        {notificacoesFiltradas.length > 0 ? (
          <div style={styles.notificacoesList}>
            {notificacoesFiltradas.map((notificacao) => (
              <div
                key={notificacao.id}
                style={{
                  ...styles.notificacaoItem,
                  ...(!notificacao.lida && styles.notificacaoItemNaoLida)
                }}
              >
                <div style={styles.notificacaoHeader}>
                  <h3 style={{
                    ...styles.notificacaoTitulo,
                    ...(!notificacao.lida && styles.notificacaoTituloNaoLida)
                  }}>
                    {notificacao.titulo}
                  </h3>
                  <span style={styles.notificacaoTempo}>
                    {notificacao.tempo}
                  </span>
                </div>
                
                <p style={styles.notificacaoDescricao}>
                  {notificacao.descricao}
                </p>
                
                <div style={styles.notificacaoAcoes}>
                  {!notificacao.lida ? (
                    <button
                      style={styles.acaoButton}
                      onClick={() => marcarComoLida(notificacao.id)}
                      title="Marcar como lida"
                    >
                      <FaCheck size={14} />
                      Marcar como lida
                    </button>
                  ) : (
                    <button
                      style={styles.acaoButton}
                      onClick={() => marcarComoNaoLida(notificacao.id)}
                      title="Marcar como não lida"
                    >
                      <FaEyeSlash size={14} />
                      Marcar como não lida
                    </button>
                  )}
                  
                  <button
                    style={{
                      ...styles.acaoButton,
                      ...styles.acaoButtonPerigo
                    }}
                    onClick={() => excluirNotificacao(notificacao.id)}
                    title="Excluir notificação"
                  >
                    <FaTrash size={14} />
                    Excluir
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={styles.semNotificacoes}>
            <FaBell style={styles.semNotificacoesIcon} />
            <div style={styles.semNotificacoesTitulo}>
              Nenhuma notificação encontrada
            </div>
            <div style={styles.semNotificacoesDescricao}>
              {filtroAtivo === 'todas' 
                ? 'Você não tem notificações no momento.'
                : `Não há notificações ${filtroAtivo === 'nao-lidas' ? 'não lidas' : filtroAtivo === 'lidas' ? 'lidas' : filtroAtivo}.`
              }
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Notificacao;