import React from 'react';
import Menu from '../components/Menu';
import { FaUserCircle, FaPhone, FaEnvelope, FaMapMarkerAlt, FaLinkedin, FaFacebook, FaInstagram, FaYoutube, FaGlobe, FaClock, FaWhatsapp, FaSkype } from 'react-icons/fa';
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
  suporteContainer: {
    display: 'flex',
    minHeight: '100vh',
    background: '#f5f6fa',
    transition: 'all 0.3s ease',
  },
  suporteContainerDark: {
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
  contactGrid: {
    display: 'flex',
    flexDirection: 'row',
    gap: 24,
    marginBottom: 32,
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  contactCard: {
    background: '#fff',
    border: '1px solid #e0e0e0',
    borderRadius: 16,
    padding: '24px',
    transition: 'all 0.3s ease',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  contactCardDark: {
    background: '#2d2d2d',
    border: '1px solid #404040',
    boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
  },
  contactCardHeader: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: 20,
    gap: 12,
  },
  contactCardIcon: {
    background: '#007399',
    color: '#fff',
    padding: '12px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.2rem',
  },
  contactCardTitle: {
    fontSize: '1.2rem',
    fontWeight: 600,
    margin: 0,
    transition: 'color 0.3s ease',
  },
  contactCardTitleDark: {
    color: '#ffffff',
  },
  contactItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
    padding: '12px',
    background: '#f8f9fa',
    borderRadius: 8,
    transition: 'all 0.3s ease',
  },
  contactItemDark: {
    background: '#1a1a1a',
  },
  contactItemIcon: {
    color: '#007399',
    fontSize: '1rem',
    minWidth: '20px',
  },
  contactItemContent: {
    flex: 1,
  },
  contactItemLabel: {
    fontSize: '0.9rem',
    fontWeight: 500,
    color: '#666',
    marginBottom: 4,
    transition: 'color 0.3s ease',
  },
  contactItemLabelDark: {
    color: '#b0b0b0',
  },
  contactItemValue: {
    fontSize: '1rem',
    color: '#333',
    fontWeight: 500,
    transition: 'color 0.3s ease',
  },
  contactItemValueDark: {
    color: '#ffffff',
  },
  contactItemLink: {
    color: '#007399',
    textDecoration: 'none',
    fontWeight: 500,
    transition: 'color 0.3s ease',
  },
  contactItemLinkDark: {
    color: '#4fc3f7',
  },
  contactItemLinkHover: {
    color: '#005a7a',
    textDecoration: 'underline',
  },
  contactItemLinkHoverDark: {
    color: '#29b6f6',
  },
  socialGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
    gap: 16,
    marginTop: 16,
  },
  socialButton: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 8,
    padding: '16px',
    background: '#f8f9fa',
    border: '1px solid #e0e0e0',
    borderRadius: 12,
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    textDecoration: 'none',
    color: 'inherit',
  },
  socialButtonDark: {
    background: '#1a1a1a',
    border: '1px solid #404040',
  },
  socialButtonHover: {
    background: '#e9ecef',
    transform: 'translateY(-2px)',
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
  },
  socialButtonHoverDark: {
    background: '#2d2d2d',
    boxShadow: '0 4px 12px rgba(0,0,0,0.4)',
  },
  socialIcon: {
    fontSize: '1.5rem',
    color: '#007399',
  },
  socialName: {
    fontSize: '0.9rem',
    fontWeight: 500,
    textAlign: 'center',
  },
  emergencySection: {
    background: 'linear-gradient(135deg, #ff6b6b, #ee5a52)',
    color: '#fff',
    padding: '24px',
    borderRadius: 16,
    marginBottom: 32,
    textAlign: 'center',
  },
  emergencyTitle: {
    fontSize: '1.4rem',
    fontWeight: 600,
    margin: '0 0 16px 0',
  },
  emergencyPhone: {
    fontSize: '2rem',
    fontWeight: 700,
    margin: '0 0 8px 0',
  },
  emergencyDescription: {
    fontSize: '1rem',
    opacity: 0.9,
    margin: 0,
  },
  mapSection: {
    background: '#fff',
    border: '1px solid #e0e0e0',
    borderRadius: 16,
    padding: '24px',
    marginBottom: 32,
    transition: 'all 0.3s ease',
  },
  mapSectionDark: {
    background: '#2d2d2d',
    border: '1px solid #404040',
  },
  mapTitle: {
    fontSize: '1.3rem',
    fontWeight: 600,
    margin: '0 0 20px 0',
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    transition: 'color 0.3s ease',
  },
  mapTitleDark: {
    color: '#ffffff',
  },
  mapPlaceholder: {
    background: '#f8f9fa',
    border: '2px dashed #dee2e6',
    borderRadius: 12,
    padding: '60px 20px',
    textAlign: 'center',
    color: '#6c757d',
    transition: 'all 0.3s ease',
  },
  mapPlaceholderDark: {
    background: '#1a1a1a',
    border: '2px dashed #404040',
    color: '#b0b0b0',
  },
  mapIcon: {
    fontSize: '3rem',
    marginBottom: 16,
    opacity: 0.5,
  },
  mapText: {
    fontSize: '1.1rem',
    margin: 0,
  },
  addressInfo: {
    marginTop: 20,
    padding: '20px',
    background: '#f8f9fa',
    borderRadius: 12,
    transition: 'all 0.3s ease',
  },
  addressInfoDark: {
    background: '#1a1a1a',
  },
  addressLine: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
    fontSize: '1rem',
    transition: 'color 0.3s ease',
  },
  addressLineDark: {
    color: '#e0e0e0',
  },
  addressIcon: {
    color: '#007399',
    minWidth: '20px',
  },
};

const contatosData = {
  telefones: [
    { tipo: 'Suporte Técnico', numero: '(11) 3000-1234', horario: '24h/7 dias', icone: FaPhone },
    { tipo: 'Comercial', numero: '(11) 3000-5678', horario: '8h às 18h (Seg-Sex)', icone: FaPhone },
    { tipo: 'WhatsApp', numero: '(11) 99999-9999', horario: '24h/7 dias', icone: FaWhatsapp },
    { tipo: 'Emergências', numero: '(11) 99999-8888', horario: '24h/7 dias', icone: FaPhone }
  ],
  emails: [
    { tipo: 'Suporte Geral', email: 'suporte@scanneroral.com.br', icone: FaEnvelope },
    { tipo: 'Suporte Técnico', email: 'tecnico@scanneroral.com.br', icone: FaEnvelope },
    { tipo: 'Comercial', email: 'comercial@scanneroral.com.br', icone: FaEnvelope },
    { tipo: 'Financeiro', email: 'financeiro@scanneroral.com.br', icone: FaEnvelope },
    { tipo: 'Parcerias', email: 'parcerias@scanneroral.com.br', icone: FaEnvelope }
  ],
  endereco: {
    rua: 'Rua das Tecnologias, 123',
    bairro: 'Centro Tecnológico',
    cidade: 'São Paulo',
    estado: 'SP',
    cep: '01234-567',
    pais: 'Brasil'
  },
  redesSociais: [
    { nome: 'LinkedIn', url: 'https://linkedin.com/company/scanneroral', icone: FaLinkedin, cor: '#0077b5' },
    { nome: 'Facebook', url: 'https://facebook.com/scanneroral', icone: FaFacebook, cor: '#1877f2' },
    { nome: 'Instagram', url: 'https://instagram.com/scanneroral', icone: FaInstagram, cor: '#e4405f' },
    { nome: 'YouTube', url: 'https://youtube.com/scanneroral', icone: FaYoutube, cor: '#ff0000' }
  ],
  horariosAtendimento: [
    { dia: 'Segunda a Sexta', horario: '8h às 18h', icone: FaClock },
    { dia: 'Sábado', horario: '9h às 14h', icone: FaClock },
    { dia: 'Domingo', horario: 'Fechado', icone: FaClock }
  ],
  outrosContatos: [
    { tipo: 'Skype', valor: 'scanneroral.support', icone: FaSkype },
    { tipo: 'Website', valor: 'www.scanneroral.com.br', icone: FaGlobe }
  ]
};

const Suporte = () => {
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const { isDarkMode } = useTheme();
  
  const handleLogout = () => {
    navigate('/login');
  };

  const handleSocialClick = (url) => {
    window.open(url, '_blank');
  };

  const styles = {
    suporteContainer: {
      ...baseStyles.suporteContainer,
      ...(isDarkMode && baseStyles.suporteContainerDark),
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
    divider: {
      ...baseStyles.divider,
      ...(isDarkMode && baseStyles.dividerDark),
      width: isMobile ? 'calc(100% + 4vw)' : 'calc(100% + 96px)',
      margin: isMobile ? '5px -2vw 12px -2vw' : '5px -48px 12px -48px',
    },
    contactGrid: {
      ...baseStyles.contactGrid,
      flexDirection: isMobile ? 'column' : 'row',
      gap: isMobile ? 16 : 24,
      marginBottom: isMobile ? 20 : 32,
    },
    contactCard: {
      ...baseStyles.contactCard,
      ...(isDarkMode && baseStyles.contactCardDark),
      padding: isMobile ? '16px' : '24px',
      flex: isMobile ? 'none' : '1 1 280px',
      minWidth: isMobile ? 'auto' : '280px',
      maxWidth: isMobile ? '100%' : '320px',
    },
    contactCardHeader: {
      ...baseStyles.contactCardHeader,
      marginBottom: isMobile ? 16 : 20,
    },
    contactCardIcon: {
      ...baseStyles.contactCardIcon,
      padding: isMobile ? '10px' : '12px',
      fontSize: isMobile ? '1rem' : '1.2rem',
    },
    contactCardTitle: {
      ...baseStyles.contactCardTitle,
      ...(isDarkMode && baseStyles.contactCardTitleDark),
      fontSize: isMobile ? '1.1rem' : '1.2rem',
    },
    contactItem: {
      ...baseStyles.contactItem,
      ...(isDarkMode && baseStyles.contactItemDark),
      padding: isMobile ? '10px' : '12px',
      marginBottom: isMobile ? 12 : 16,
    },
    contactItemIcon: {
      ...baseStyles.contactItemIcon,
      fontSize: isMobile ? '0.9rem' : '1rem',
    },
    contactItemLabel: {
      ...baseStyles.contactItemLabel,
      ...(isDarkMode && baseStyles.contactItemLabelDark),
      fontSize: isMobile ? '0.8rem' : '0.9rem',
    },
    contactItemValue: {
      ...baseStyles.contactItemValue,
      ...(isDarkMode && baseStyles.contactItemValueDark),
      fontSize: isMobile ? '0.9rem' : '1rem',
    },
    contactItemLink: {
      ...baseStyles.contactItemLink,
      ...(isDarkMode && baseStyles.contactItemLinkDark),
    },
    socialGrid: {
      ...baseStyles.socialGrid,
      gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(120px, 1fr))',
      gap: isMobile ? 12 : 16,
    },
    socialButton: {
      ...baseStyles.socialButton,
      ...(isDarkMode && baseStyles.socialButtonDark),
      padding: isMobile ? '12px' : '16px',
    },
    emergencySection: {
      ...baseStyles.emergencySection,
      padding: isMobile ? '16px' : '24px',
      marginBottom: isMobile ? 20 : 32,
    },
    emergencyTitle: {
      ...baseStyles.emergencyTitle,
      fontSize: isMobile ? '1.2rem' : '1.4rem',
    },
    emergencyPhone: {
      ...baseStyles.emergencyPhone,
      fontSize: isMobile ? '1.6rem' : '2rem',
    },
    mapSection: {
      ...baseStyles.mapSection,
      ...(isDarkMode && baseStyles.mapSectionDark),
      padding: isMobile ? '16px' : '24px',
      marginBottom: isMobile ? 20 : 32,
    },
    mapTitle: {
      ...baseStyles.mapTitle,
      ...(isDarkMode && baseStyles.mapTitleDark),
      fontSize: isMobile ? '1.1rem' : '1.3rem',
    },
    mapPlaceholder: {
      ...baseStyles.mapPlaceholder,
      ...(isDarkMode && baseStyles.mapPlaceholderDark),
      padding: isMobile ? '40px 16px' : '60px 20px',
    },
    mapIcon: {
      ...baseStyles.mapIcon,
      fontSize: isMobile ? '2.5rem' : '3rem',
    },
    mapText: {
      ...baseStyles.mapText,
      fontSize: isMobile ? '1rem' : '1.1rem',
    },
    addressInfo: {
      ...baseStyles.addressInfo,
      ...(isDarkMode && baseStyles.addressInfoDark),
      padding: isMobile ? '16px' : '20px',
    },
    addressLine: {
      ...baseStyles.addressLine,
      ...(isDarkMode && baseStyles.addressLineDark),
      fontSize: isMobile ? '0.9rem' : '1rem',
    },
    addressIcon: {
      ...baseStyles.addressIcon,
      minWidth: isMobile ? '18px' : '20px',
    },
  };

  return (
    <div style={styles.suporteContainer}>
      <Menu onLogout={handleLogout} />
      <main style={styles.mainContent}>
        <header style={styles.topBar}>
          <h1 style={styles.topBarTitle}>Contatos</h1>
          <div style={styles.avatar}>
            <FaUserCircle size={isMobile ? 26 : 32} />
          </div>
        </header>
        
        <div style={styles.divider} />
        
        {/* Seção de Emergência */}
        <div style={styles.emergencySection}>
          <h2 style={styles.emergencyTitle}>🚨 Suporte de Emergência 24h</h2>
          <div style={styles.emergencyPhone}>(11) 99999-8888</div>
          <p style={styles.emergencyDescription}>
            Para casos críticos e emergências técnicas, nossa equipe está disponível 24 horas por dia, 7 dias por semana
          </p>
        </div>

        {/* Grid de Contatos */}
        <div style={styles.contactGrid}>
          {/* Telefones */}
          <div style={styles.contactCard}>
            <div style={styles.contactCardHeader}>
              <div style={styles.contactCardIcon}>
                <FaPhone />
              </div>
              <h3 style={styles.contactCardTitle}>Telefones</h3>
            </div>
            {contatosData.telefones.map((telefone, index) => (
              <div key={index} style={styles.contactItem}>
                <div style={styles.contactItemIcon}>
                  <telefone.icone />
                </div>
                <div style={styles.contactItemContent}>
                  <div style={styles.contactItemLabel}>{telefone.tipo}</div>
                  <div style={styles.contactItemValue}>{telefone.numero}</div>
                  <div style={styles.contactItemLabel}>{telefone.horario}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Emails */}
          <div style={styles.contactCard}>
            <div style={styles.contactCardHeader}>
              <div style={styles.contactCardIcon}>
                <FaEnvelope />
              </div>
              <h3 style={styles.contactCardTitle}>Emails</h3>
            </div>
            {contatosData.emails.map((email, index) => (
              <div key={index} style={styles.contactItem}>
                <div style={styles.contactItemIcon}>
                  <email.icone />
                </div>
                <div style={styles.contactItemContent}>
                  <div style={styles.contactItemLabel}>{email.tipo}</div>
                  <a 
                    href={`mailto:${email.email}`}
                    style={styles.contactItemLink}
                    onMouseEnter={(e) => {
                      e.target.style.color = isDarkMode ? '#29b6f6' : '#005a7a';
                      e.target.style.textDecoration = 'underline';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.color = isDarkMode ? '#4fc3f7' : '#007399';
                      e.target.style.textDecoration = 'none';
                    }}
                  >
                    {email.email}
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Horários */}
          <div style={styles.contactCard}>
            <div style={styles.contactCardHeader}>
              <div style={styles.contactCardIcon}>
                <FaClock />
              </div>
              <h3 style={styles.contactCardTitle}>Horários de Atendimento</h3>
            </div>
            {contatosData.horariosAtendimento.map((horario, index) => (
              <div key={index} style={styles.contactItem}>
                <div style={styles.contactItemIcon}>
                  <horario.icone />
                </div>
                <div style={styles.contactItemContent}>
                  <div style={styles.contactItemValue}>{horario.dia}</div>
                  <div style={styles.contactItemLabel}>{horario.horario}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Outros Contatos */}
          <div style={styles.contactCard}>
            <div style={styles.contactCardHeader}>
              <div style={styles.contactCardIcon}>
                <FaGlobe />
              </div>
              <h3 style={styles.contactCardTitle}>Outros Contatos</h3>
            </div>
            {contatosData.outrosContatos.map((contato, index) => (
              <div key={index} style={styles.contactItem}>
                <div style={styles.contactItemIcon}>
                  <contato.icone />
                </div>
                <div style={styles.contactItemContent}>
                  <div style={styles.contactItemLabel}>{contato.tipo}</div>
                  <div style={styles.contactItemValue}>{contato.valor}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Redes Sociais */}
        <div style={styles.contactCard}>
          <div style={styles.contactCardHeader}>
            <div style={styles.contactCardIcon}>
              <FaGlobe />
            </div>
            <h3 style={styles.contactCardTitle}>Redes Sociais</h3>
          </div>
          <div style={styles.socialGrid}>
            {contatosData.redesSociais.map((rede, index) => (
              <div
                key={index}
                style={styles.socialButton}
                onClick={() => handleSocialClick(rede.url)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = isDarkMode ? '#2d2d2d' : '#e9ecef';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = isDarkMode 
                    ? '0 4px 12px rgba(0,0,0,0.4)' 
                    : '0 4px 12px rgba(0,0,0,0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = isDarkMode ? '#1a1a1a' : '#f8f9fa';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div style={{...styles.socialIcon, color: rede.cor}}>
                  <rede.icone />
                </div>
                <div style={styles.socialName}>{rede.nome}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Mapa e Endereço */}
        <div style={styles.mapSection}>
          <h3 style={styles.mapTitle}>
            <FaMapMarkerAlt />
            Localização
          </h3>
          
          <div style={styles.mapPlaceholder}>
            <div style={styles.mapIcon}>
              <FaMapMarkerAlt />
            </div>
            <div style={styles.mapText}>Mapa interativo será carregado aqui</div>
          </div>

          <div style={styles.addressInfo}>
            <div style={styles.addressLine}>
              <FaMapMarkerAlt style={styles.addressIcon} />
              <span>{contatosData.endereco.rua}</span>
            </div>
            <div style={styles.addressLine}>
              <FaMapMarkerAlt style={styles.addressIcon} />
              <span>{contatosData.endereco.bairro}</span>
            </div>
            <div style={styles.addressLine}>
              <FaMapMarkerAlt style={styles.addressIcon} />
              <span>{contatosData.endereco.cidade} - {contatosData.endereco.estado}</span>
            </div>
            <div style={styles.addressLine}>
              <FaMapMarkerAlt style={styles.addressIcon} />
              <span>CEP: {contatosData.endereco.cep}</span>
            </div>
            <div style={styles.addressLine}>
              <FaMapMarkerAlt style={styles.addressIcon} />
              <span>{contatosData.endereco.pais}</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Suporte;
