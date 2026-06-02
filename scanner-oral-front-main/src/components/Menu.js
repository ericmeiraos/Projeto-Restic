import React from 'react';
import { FaHome, FaChartBar, FaBook, FaBell, FaCog, FaCreditCard, FaLifeRing, FaSignOutAlt, FaSun, FaMoon, FaBars, FaTimes, FaFlask } from 'react-icons/fa';
import LogoScannerOral from '../assets/Logo-ScannerOral.png';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';

const styles = {
  menuLateral: (isMobile, open) => ({
    width: isMobile ? '280px' : '240px',
    background: 'var(--menu-bg)',
    height: '100vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    boxShadow: 'var(--menu-shadow)',
    padding: '24px 0 16px 0',
    position: 'fixed',
    left: isMobile ? (open ? '0px' : '-300px') : '0px',
    top: '0px',
    zIndex: isMobile ? 1000 : 100,
    transition: isMobile ? 'left 0.3s ease' : 'none',
    overflowY: 'auto',
    overflowX: 'hidden',
    transform: 'translateZ(0)', // Força aceleração de hardware
    backfaceVisibility: 'hidden', // Melhora performance
  }),
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100vh',
    background: 'var(--modal-overlay)',
    zIndex: 999,
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 0,
    margin: 0,
    marginBottom: 0,
    height: 40,
  },
  logoImg: {
    width: 220,
    height: 'auto',
    objectFit: 'contain',
    display: 'block',
    margin: 0,
    padding: 0,
  },
  closeBtn: {
    position: 'absolute',
    top: 18,
    right: 18,
    background: 'none',
    border: 'none',
    fontSize: 28,
    cursor: 'pointer',
    color: 'var(--text-primary)',
    zIndex: 1100,
    display: 'flex',
    alignItems: 'center',
  },
  hamburger: {
    position: 'fixed',
    top: 18,
    left: 18,
    background: 'var(--bg-secondary)',
    border: 'none',
    borderRadius: 6,
    boxShadow: 'var(--shadow)',
    fontSize: 28,
    cursor: 'pointer',
    zIndex: 1200,
    display: 'flex',
    alignItems: 'center',
    padding: 8,
    color: 'var(--text-primary)',
  },
  nav: {
    marginTop: '20px',
    paddingTop: '0px',
    width: '100%',
    boxSizing: 'border-box',
    flex: 1,
    overflowY: 'auto',
  },
  navUl: {
    listStyle: 'none',
    padding: '0px',
    margin: '0px',
    paddingTop: '0px',
    width: '100%',
    boxSizing: 'border-box',
  },
  navLi: (isMobile) => ({
    display: 'flex',
    alignItems: 'center',
    gap: isMobile ? '16px' : '12px',
    padding: isMobile ? '16px 24px' : '12px 32px',
    color: 'var(--text-primary)',
    fontSize: isMobile ? '1.1rem' : '1.05rem',
    cursor: 'pointer',
    borderRadius: '6px',
    transition: 'background 0.2s ease',
    margin: '0px',
    minHeight: isMobile ? '56px' : '48px',
    width: '100%',
    boxSizing: 'border-box',
    position: 'relative',
  }),
  navLiHover: {
    background: 'var(--button-secondary-bg)',
  },
  menuBottom: (isMobile) => ({
    padding: isMobile ? '0px 24px' : '0px 32px',
    width: '100%',
    boxSizing: 'border-box',
    position: 'relative',
  }),
  temaToggle: (isMobile) => ({
    display: 'flex',
    alignItems: 'center',
    gap: isMobile ? '12px' : '10px',
    fontSize: isMobile ? '1.05rem' : '1rem',
    marginBottom: '18px',
    cursor: 'pointer',
    color: 'var(--text-primary)',
    padding: isMobile ? '12px 16px' : '8px 12px',
    borderRadius: '6px',
    transition: 'background 0.2s ease',
    minHeight: isMobile ? '48px' : '40px',
    width: '100%',
    boxSizing: 'border-box',
    position: 'relative',
  }),
  temaToggleHover: {
    background: 'var(--button-secondary-bg)',
  },
  desconectar: (isMobile) => ({
    display: 'flex',
    alignItems: 'center',
    gap: isMobile ? '12px' : '10px',
    fontSize: isMobile ? '1.05rem' : '1rem',
    marginBottom: '50px',
    cursor: 'pointer',
    color: 'var(--error-color)',
    fontWeight: 500,
    padding: isMobile ? '12px 16px' : '8px 12px',
    borderRadius: '6px',
    transition: 'background 0.2s ease',
    minHeight: isMobile ? '48px' : '40px',
    width: '100%',
    boxSizing: 'border-box',
    position: 'relative',
  }),
  desconectarHover: {
    background: 'var(--button-secondary-bg)',
  },
};

function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState(window.innerWidth <= 768);
  React.useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  return isMobile;
}

const Menu = ({ onLogout }) => {
  const [hovered, setHovered] = React.useState(null);
  const [open, setOpen] = React.useState(false);
  const [temaHovered, setTemaHovered] = React.useState(false);
  const [desconectarHovered, setDesconectarHovered] = React.useState(false);
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const { isDarkMode, toggleTheme } = useTheme();
  
  const menuItems = [
    { icon: <FaHome />, label: 'Início', onClick: () => navigate('/home') },
    { icon: <FaChartBar />, label: 'Análises', onClick: () => navigate('/analises') },
    { icon: <FaFlask />, label: 'Teste de Modelos', onClick: () => navigate('/teste-modelos') },
    { icon: <FaBook />, label: 'Documentação', onClick: () => navigate('/documentacao') },
    //{ icon: <FaBell />, label: 'Notificações', onClick: () => navigate('/notificacao') },
   // { icon: <FaCog />, label: 'Configurações e Segurança' },
   // { icon: <FaCreditCard />, label: 'Pagamentos', onClick: () => navigate('/pagamentos') },
   // { icon: <FaLifeRing />, label: 'Suporte', onClick: () => navigate('/suporte') },
  ];

  // Fecha menu ao clicar fora
  React.useEffect(() => {
    if (!isMobile || !open) return;
    const handleClick = (e) => {
      if (!document.getElementById('menu-lateral')?.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [isMobile, open]);

  return (
    <>
      {isMobile && !open && (
        <button style={styles.hamburger} onClick={() => setOpen(true)} aria-label="Abrir menu">
          <FaBars />
        </button>
      )}
      {isMobile && open && <div style={styles.overlay} />}
      {(open || !isMobile) && (
        <aside id="menu-lateral" style={styles.menuLateral(isMobile, open)}>
          {isMobile && (
            <button style={styles.closeBtn} onClick={() => setOpen(false)} aria-label="Fechar menu">
              <FaTimes />
            </button>
          )}
          <div style={styles.logo}>
            <img src={LogoScannerOral} alt="Logo ScannerOral" style={styles.logoImg} />
          </div>
          <nav style={styles.nav}>
            <ul style={styles.navUl}>
              {menuItems.map((item, idx) => (
                <li
                  key={item.label}
                  style={{
                    ...styles.navLi(isMobile),
                    ...(hovered === idx ? styles.navLiHover : {}),
                  }}
                  onMouseEnter={() => setHovered(idx)}
                  onMouseLeave={() => setHovered(null)}
                  onClick={item.onClick}
                >
                  {item.icon}<span>{item.label}</span>
                </li>
              ))}
            </ul>
          </nav>
          <div style={styles.menuBottom(isMobile)}>
            <div 
              style={{
                ...styles.temaToggle(isMobile),
                ...(temaHovered ? styles.temaToggleHover : {}),
              }}
              onMouseEnter={() => setTemaHovered(true)}
              onMouseLeave={() => setTemaHovered(false)}
              onClick={toggleTheme}
            >
              {isDarkMode ? <FaSun /> : <FaMoon />}
              <span>{isDarkMode ? 'Tema claro' : 'Tema escuro'}</span>
            </div>
            {/* Linha transparente */}
            <div
              style={{
                width: '100%',
                height: 2,
                background: 'var(--border-color)',
                margin: '5px 0 12px 0',
                border: 'none',
                opacity: 0.3,
              }}
            />
            <div 
              style={{
                ...styles.desconectar(isMobile),
                ...(desconectarHovered ? styles.desconectarHover : {}),
              }}
              onMouseEnter={() => setDesconectarHovered(true)}
              onMouseLeave={() => setDesconectarHovered(false)}
              onClick={onLogout}
            >
              <FaSignOutAlt />
              <span>Desconectar</span>
            </div>
          </div>
        </aside>
      )}
    </>
  );
};

export default Menu; 