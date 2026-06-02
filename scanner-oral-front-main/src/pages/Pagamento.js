import React from 'react';
import Menu from '../components/Menu';
import { FaUserCircle } from 'react-icons/fa';
import ImagemTutorial from '../assets/imagem-tutorial.png';
import { useNavigate } from 'react-router-dom';
import Modal from '../components/Modal';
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
  pagamentoContainer: {
    display: 'flex',
    minHeight: '100vh',
    background: '#f5f6fa',
    transition: 'all 0.3s ease',
  },
  pagamentoContainerDark: {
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
  searchInput: {
    padding: '8px 16px',
    border: '1px solid #d1d5db',
    borderRadius: 6,
    fontSize: '1rem',
    background: '#fff',
    width: 180,
    maxWidth: '100%',
    transition: 'all 0.3s ease',
  },
  searchInputDark: {
    border: '1px solid #404040',
    background: '#2d2d2d',
    color: '#ffffff',
  },
  novaChave: {
    background: '#007399',
    color: '#fff',
    border: 'none',
    borderRadius: 6,
    padding: '8px 18px',
    fontSize: '1rem',
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  novaChaveDark: {
    background: '#005a7a',
  },
  filtrarOrganizar: {
    background: '#f0f4f8',
    color: '#222',
    border: 'none',
    borderRadius: 6,
    padding: '8px 14px',
    fontSize: '1rem',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  filtrarOrganizarDark: {
    background: '#2d2d2d',
    color: '#ffffff',
  },
  avatar: {
    marginLeft: 12,
  },
  chavesAcesso: {
    marginBottom: 32,
  },
  cardsChaves: {
    display: 'flex',
    gap: 24,
  },
  cardChave: {
    background: '#fff',
    borderRadius: 12,
    boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
    padding: '24px 32px',
    minWidth: 220,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  cardChaveDark: {
    background: '#2d2d2d',
    boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
  },
  cardChaveAtivo: {},
  cardChaveDesativado: {},
  cardChaveTitulo: {
    fontSize: '1.1rem',
    fontWeight: 500,
    marginBottom: 8,
    transition: 'color 0.3s ease',
  },
  cardChaveTituloDark: {
    color: '#ffffff',
  },
  cardChaveStatus: {
    fontSize: '2rem',
    fontWeight: 700,
    marginBottom: 8,
  },
  cardChaveStatusAtivo: {
    color: '#007399',
  },
  cardChaveStatusDesativado: {
    color: '#e53935',
  },
  cardChaveVerMais: {
    fontSize: '0.95rem',
    color: '#888',
    transition: 'color 0.3s ease',
  },
  cardChaveVerMaisDark: {
    color: '#b0b0b0',
  },
  informacoesUteis: {
    marginTop: 24,
  },
  infoCard: {
    display: 'flex',
    alignItems: 'center',
    background: '#fff',
    borderRadius: 12,
    boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
    padding: '20px 28px',
    gap: 18,
    maxWidth: '100%',
    flexDirection: 'column',
    textAlign: 'center',
    transition: 'all 0.3s ease',
  },
  infoCardDark: {
    background: '#2d2d2d',
    boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
  },
  infoImg: {
    width: '100%',
    maxWidth: 400,
    height: 'auto',
    borderRadius: 8,
    display: 'block',
  },
  infoDesc: {
    fontSize: '1.05rem',
    color: '#222',
    transition: 'color 0.3s ease',
  },
  infoDescDark: {
    color: '#ffffff',
  },
  pagamentoRow: {
    position: 'relative',
    width: '100%',
    maxWidth: 'none',
    margin: '0 0 32px 0',
    minHeight: 60,
  },
  infoCol: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'center',
    textAlign: 'left',
  },
  valorBox: {
    position: 'absolute',
    right: 0,
    top: 0,
    background: '#fff',
    border: '1px solid #eee',
    borderRadius: 8,
    padding: '12px 32px',
    fontWeight: 600,
    fontSize: '1.15rem',
    minWidth: 120,
    textAlign: 'center',
    boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
    transition: 'all 0.3s ease',
  },
  valorBoxDark: {
    background: '#2d2d2d',
    border: '1px solid #404040',
    color: '#ffffff',
    boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
  },
  titulo: {
    fontWeight: 600,
    fontSize: '1.25rem',
    marginBottom: 2,
    textAlign: 'left',
    transition: 'color 0.3s ease',
  },
  tituloDark: {
    color: '#ffffff',
  },
  descricao: {
    color: '#444',
    fontSize: '1rem',
    marginBottom: 18,
    textAlign: 'left',
    transition: 'color 0.3s ease',
  },
  descricaoDark: {
    color: '#b0b0b0',
  },
  card: {
    borderRadius: 14,
    boxShadow: '0 4px 24px rgba(0,0,0,0.10)',
    padding: '32px 32px 24px 32px',
    maxWidth: 600,
    width: '100%',
    margin: '0 auto',
    border: '1px solid #eee',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    transition: 'all 0.3s ease',
  },
  cardDark: {
    background: '#2d2d2d',
    border: '1px solid #404040',
    boxShadow: '0 4px 24px rgba(0,0,0,0.3)',
  },
  label: {
    fontWeight: 500,
    marginBottom: 4,
    display: 'block',
    transition: 'color 0.3s ease',
  },
  labelDark: {
    color: '#ffffff',
  },
  input: {
    width: '100%',
    padding: 10,
    borderRadius: 6,
    border: '1px solid #ddd',
    marginBottom: 18,
    background: '#fafbfc',
    fontSize: '1rem',
    transition: 'all 0.3s ease',
  },
  inputDark: {
    border: '1px solid #404040',
    background: '#1a1a1a',
    color: '#ffffff',
  },
  row: {
    display: 'flex',
    gap: 16,
    marginBottom: 18,
  },
  inputHalf: {
    flex: 1,
    padding: 10,
    borderRadius: 6,
    border: '1px solid #ddd',
    background: '#fafbfc',
    fontSize: '1rem',
    transition: 'all 0.3s ease',
  },
  inputHalfDark: {
    border: '1px solid #404040',
    background: '#1a1a1a',
    color: '#ffffff',
  },
  btn: {
    width: '100%',
    background: '#007399',
    color: '#fff',
    border: 'none',
    borderRadius: 6,
    padding: '12px 0',
    fontWeight: 500,
    fontSize: '1.08rem',
    cursor: 'pointer',
    marginTop: 8,
    transition: 'all 0.3s ease',
  },
  btnDark: {
    background: '#005a7a',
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
};

const Pagamento = () => {
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const { isDarkMode } = useTheme();
  
  const handleLogout = () => {
    navigate('/login');
  };

  const styles = {
    pagamentoContainer: {
      ...baseStyles.pagamentoContainer,
      ...(isDarkMode && baseStyles.pagamentoContainerDark),
      display: 'flex',
      minHeight: '100vh',
      flexDirection: isMobile ? 'column' : 'row',
      marginLeft: isMobile ? 0 : 240,
      width: isMobile ? '100%' : 'calc(100% - 240px)',
    },
    mainContent: {
      ...baseStyles.mainContent,
      ...(isDarkMode && baseStyles.mainContentDark),
      flex: 1,
      padding: isMobile ? '16px 2vw' : '32px 48px',
      minWidth: 0,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
      justifyContent: 'flex-start',
      width: '100%',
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
      textAlign: isMobile ? 'center' : 'left',
      flex: 1,
    },
    avatar: {
      ...baseStyles.avatar,
      marginLeft: 12,
      alignSelf: 'center',
      marginRight: isMobile ? 8 : 0,
    },
    pagamentoRow: {
      ...baseStyles.pagamentoRow,
      position: 'relative',
      width: '100%',
      maxWidth: 'none',
      margin: '0 0 32px 0',
      minHeight: 60,
    },
    infoCol: {
      ...baseStyles.infoCol,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
      justifyContent: 'center',
      textAlign: 'left',
    },
    valorBox: {
      ...baseStyles.valorBox,
      ...(isDarkMode && baseStyles.valorBoxDark),
      position: 'absolute',
      right: 0,
      top: 0,
      borderRadius: 8,
      padding: '12px 32px',
      fontWeight: 600,
      fontSize: '1.15rem',
      minWidth: 120,
      textAlign: 'center',
    },
    titulo: {
      ...baseStyles.titulo,
      ...(isDarkMode && baseStyles.tituloDark),
      fontWeight: 600,
      fontSize: isMobile ? '1.15rem' : '1.25rem',
      marginBottom: 2,
      textAlign: 'left',
    },
    descricao: {
      ...baseStyles.descricao,
      ...(isDarkMode && baseStyles.descricaoDark),
      color: '#444',
      fontSize: isMobile ? '0.98rem' : '1rem',
      marginBottom: 18,
      textAlign: 'left',
    },
    card: {
      ...baseStyles.card,
      ...(isDarkMode && baseStyles.cardDark),
      borderRadius: 14,
      boxShadow: isDarkMode ? '0 4px 24px rgba(0,0,0,0.3)' : '0 4px 24px rgba(0,0,0,0.10)',
      padding: isMobile ? '24px 8px 20px 8px' : '32px 32px 24px 32px',
      maxWidth: 600,
      width: '100%',
      margin: '0 auto',
      border: isDarkMode ? '1px solid #404040' : '1px solid #eee',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
    },
    label: {
      ...baseStyles.label,
      ...(isDarkMode && baseStyles.labelDark),
      fontWeight: 500,
      marginBottom: 4,
      display: 'block',
    },
    input: {
      ...baseStyles.input,
      ...(isDarkMode && baseStyles.inputDark),
      width: '100%',
      padding: 10,
      borderRadius: 6,
      marginBottom: 18,
      fontSize: '1rem',
    },
    row: {
      ...baseStyles.row,
      display: 'flex',
      gap: 16,
      marginBottom: 18,
    },
    inputHalf: {
      ...baseStyles.inputHalf,
      ...(isDarkMode && baseStyles.inputHalfDark),
      flex: 1,
      padding: 10,
      borderRadius: 6,
      fontSize: '1rem',
    },
    btn: {
      ...baseStyles.btn,
      ...(isDarkMode && baseStyles.btnDark),
      width: '100%',
      color: '#fff',
      border: 'none',
      borderRadius: 6,
      padding: '12px 0',
      fontWeight: 500,
      fontSize: '1.08rem',
      cursor: 'pointer',
      marginTop: 8,
    },
    divider: {
      ...baseStyles.divider,
      ...(isDarkMode && baseStyles.dividerDark),
      width: isMobile ? 'calc(100% + 4vw)' : 'calc(100% + 96px)',
      margin: isMobile ? '5px -2vw 12px -2vw' : '5px -48px 12px -48px',
    },
  };

  return (
    <div style={styles.pagamentoContainer}>
      <Menu onLogout={handleLogout} />
      <main style={styles.mainContent}>
        <header style={styles.topBar}>
          <h1 style={styles.topBarTitle}>Pagamento</h1>
          <div style={styles.avatar}>
            <FaUserCircle size={isMobile ? 26 : 32} />
          </div>
        </header>
        
        <div style={styles.divider} />
        
        <div style={styles.pagamentoRow}>
          <div style={styles.infoCol}>
            <div style={styles.titulo}>Título do Item</div>
            <div style={styles.descricao}>Descrição detalhada do item</div>
          </div>
          <div style={styles.valorBox}>R$ 00,00</div>
        </div>
        <div style={styles.card}>
          <form style={{ width: '100%' }}>
            <label style={styles.label}>Número do cartão:</label>
            <input style={styles.input} type="text" placeholder="Número do cartão" />
            <label style={styles.label}>Nome completo:</label>
            <input style={styles.input} type="text" placeholder="Nome completo" />
            <div style={styles.row}>
              <div style={{ flex: 1 }}>
                <label style={styles.label}>Validade:</label>
                <input style={styles.inputHalf} type="text" placeholder="Validade" />
              </div>
              <div style={{ flex: 1 }}>
                <label style={styles.label}>CVV:</label>
                <input style={styles.inputHalf} type="text" placeholder="CVV" />
              </div>
            </div>
            <button type="button" style={styles.btn}>Finalizar pagamento</button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default Pagamento;
