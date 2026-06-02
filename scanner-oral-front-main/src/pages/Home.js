import React from 'react';
import Menu from '../components/Menu';
import { FaUserCircle } from 'react-icons/fa';
import ImagemTutorial from '../assets/imagem-tutorial.png';
import { useNavigate } from 'react-router-dom';
import Modal from '../components/Modal';
import api from '../services/api';
import API_CONFIG from '../config/api.config';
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
  homeContainer: {
    display: 'flex',
    minHeight: '100vh',
    background: '#f5f6fa',
    transition: 'all 0.3s ease',
  },
  homeContainerDark: {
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
    overflowX: 'auto',
    paddingBottom: 8,
    scrollbarWidth: 'thin',
    scrollbarColor: 'var(--border-color) transparent',
    '&::-webkit-scrollbar': {
      height: '6px',
    },
    '&::-webkit-scrollbar-track': {
      background: 'transparent',
    },
    '&::-webkit-scrollbar-thumb': {
      background: 'var(--border-color)',
      borderRadius: '3px',
    },
    '&::-webkit-scrollbar-thumb:hover': {
      background: 'var(--accent-color)',
    },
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
  sectionTitle: {
    fontSize: '1.3rem',
    transition: 'color 0.3s ease',
  },
  sectionTitleDark: {
    color: '#ffffff',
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
  modalContent: {
    background: '#ffffff',
    color: '#222',
    transition: 'all 0.3s ease',
  },
  modalContentDark: {
    background: '#2d2d2d',
    color: '#ffffff',
  },
  modalInput: {
    background: '#fafbfc',
    border: '1px solid #ddd',
    color: '#222',
    transition: 'all 0.3s ease',
  },
  modalInputDark: {
    background: '#1a1a1a',
    border: '1px solid #404040',
    color: '#ffffff',
  },
  modalSelect: {
    background: '#fafbfc',
    border: '1px solid #ddd',
    color: '#222',
    transition: 'all 0.3s ease',
  },
  modalSelectDark: {
    background: '#1a1a1a',
    border: '1px solid #404040',
    color: '#ffffff',
  },
  modalButton: {
    background: '#f5f6fa',
    color: '#222',
    transition: 'all 0.3s ease',
  },
  modalButtonDark: {
    background: '#404040',
    color: '#ffffff',
  },
};

const Home = () => {
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const { isDarkMode } = useTheme();
  const [modalNovaChave, setModalNovaChave] = React.useState(false);
  const [nomeChave, setNomeChave] = React.useState('');
  const [descricaoChave, setDescricaoChave] = React.useState('');
  const [dataExpiracao, setDataExpiracao] = React.useState('');
  const [plano, setPlano] = React.useState('');
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState('');
  const [successMessage, setSuccessMessage] = React.useState('');
  const [showSuccessModal, setShowSuccessModal] = React.useState(false);
  const [apiKeys, setApiKeys] = React.useState([]);
  const [loadingKeys, setLoadingKeys] = React.useState(true);
  const [selectedApiKey, setSelectedApiKey] = React.useState(null);
  const [showApiKeyModal, setShowApiKeyModal] = React.useState(false);
  const [semExpiracao, setSemExpiracao] = React.useState(false);
  const [showApiKeyValue, setShowApiKeyValue] = React.useState(false);
  const [copiedMessage, setCopiedMessage] = React.useState('');
  const [showDeleteModal, setShowDeleteModal] = React.useState(false);
  const [isDeleting, setIsDeleting] = React.useState(false);
  const [deleteErrorMessage, setDeleteErrorMessage] = React.useState('');
  const [generatedApiKey, setGeneratedApiKey] = React.useState('');
  const [showApiKeyInSuccess, setShowApiKeyInSuccess] = React.useState(false);
  
  const handleLogout = () => {
    // Aqui você pode limpar o token/localStorage se necessário
    navigate('/');
  };

  const handleApiKeyClick = (apiKey) => {
    setSelectedApiKey(apiKey);
    setShowApiKeyModal(true);
    setShowApiKeyValue(false); // Resetar visibilidade da chave
    setCopiedMessage(''); // Limpar mensagem de cópia
  };

  const copyApiKeyToClipboard = async () => {
    try {
      // Tentar obter a chave do localStorage primeiro
      const storedApiKey = localStorage.getItem('apiKey');
      const storedApiKeyInfo = localStorage.getItem('apiKeyInfo');
      
      let apiKeyToCopy = '';
      
      if (storedApiKeyInfo) {
        const apiKeyInfo = JSON.parse(storedApiKeyInfo);
        // Se a API Key selecionada corresponde à armazenada no localStorage
        if (selectedApiKey && apiKeyInfo.id === selectedApiKey.id) {
          apiKeyToCopy = storedApiKey;
        }
      }
      
      // Se não encontrou no localStorage, tentar usar o campo key da API Key (se disponível)
      if (!apiKeyToCopy && selectedApiKey && selectedApiKey.key) {
        apiKeyToCopy = selectedApiKey.key;
      }
      
      if (apiKeyToCopy) {
        await navigator.clipboard.writeText(apiKeyToCopy);
        setCopiedMessage('Chave copiada para a área de transferência!');
        setTimeout(() => setCopiedMessage(''), 40000);
      } else {
        setCopiedMessage('Chave não disponível para cópia');
        setTimeout(() => setCopiedMessage(''), 40000);
      }
    } catch (error) {
      setCopiedMessage('Erro ao copiar a chave');
      setTimeout(() => setCopiedMessage(''), 40000);
    }
  };

  const copyGeneratedApiKeyToClipboard = async () => {
    try {
      if (generatedApiKey) {
        await navigator.clipboard.writeText(generatedApiKey);
        setCopiedMessage('Chave copiada para a área de transferência!');
        setTimeout(() => setCopiedMessage(''), 40000);
      }
    } catch (error) {
      setCopiedMessage('Erro ao copiar a chave');
      setTimeout(() => setCopiedMessage(''), 40000);
    }
  };

  const handleDeleteApiKey = async () => {
    if (!selectedApiKey) return;
    
    setIsDeleting(true);
    setDeleteErrorMessage('');
    
    try {
      const token = sessionStorage.getItem('token');
      if (!token) {
        setDeleteErrorMessage('Token de autenticação não encontrado. Faça login novamente.');
        return;
      }
      
      // Usar a API de revogação que já existe no backend
      await api.delete(`${API_CONFIG.ENDPOINTS.API_KEYS_DELETE}/${selectedApiKey.id}`);
      
      // Recarregar API Keys do banco para obter o status atualizado
      const response = await api.get(API_CONFIG.ENDPOINTS.API_KEYS);
      const sortedKeys = response.data.sort((a, b) => 
        new Date(b.datahora_criacao) - new Date(a.datahora_criacao)
      );
      setApiKeys(sortedKeys);
      
      // Fechar modais
      setShowDeleteModal(false);
      setShowApiKeyModal(false);
      
      // Limpar seleção
      setSelectedApiKey(null);
      
    } catch (error) {
      console.error('Erro ao deletar API Key:', error);
      setDeleteErrorMessage('Erro ao deletar API Key. Verifique sua conexão e tente novamente.');
    } finally {
      setIsDeleting(false);
    }
  };

  // Carregar API Keys ao montar o componente
  React.useEffect(() => {
    const loadApiKeys = async () => {
      try {
        const token = sessionStorage.getItem('token');
        if (!token) {
          setLoadingKeys(false);
          return;
        }

        const response = await api.get(API_CONFIG.ENDPOINTS.API_KEYS);
        // Ordenar por data de criação (mais recentes primeiro)
        const sortedKeys = response.data.sort((a, b) => 
          new Date(b.datahora_criacao) - new Date(a.datahora_criacao)
        );
        setApiKeys(sortedKeys);
      } catch (error) {
       //console.error('Erro ao carregar API Keys:', error);
      } finally {
        setLoadingKeys(false);
      }
    };

    loadApiKeys();
  }, []);

  // Recarregar API Keys quando uma nova for criada
  React.useEffect(() => {
    if (showSuccessModal) {
      const loadApiKeys = async () => {
        try {
          const response = await api.get(API_CONFIG.ENDPOINTS.API_KEYS);
          const sortedKeys = response.data.sort((a, b) => 
            new Date(b.datahora_criacao) - new Date(a.datahora_criacao)
          );
          setApiKeys(sortedKeys);
        } catch (error) {
         //console.error('Erro ao recarregar API Keys:', error);
        }
      };
      loadApiKeys();
    }
  }, [showSuccessModal]);

  // Esconder modal de sucesso automaticamente após 40 segundos
  React.useEffect(() => {
    if (showSuccessModal) {
      const timer = setTimeout(() => {
        setShowSuccessModal(false);
      }, 40000);
      
      return () => clearTimeout(timer);
    }
  }, [showSuccessModal]);

  const generateApiKey = async () => {
    if (!nomeChave || !descricaoChave || (!semExpiracao && !dataExpiracao)) {
      setErrorMessage('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    setIsGenerating(true);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      // Verificar se o token está disponível
      const token = sessionStorage.getItem('token');
     //console.log('Token disponível:', token ? 'Sim' : 'Não');
      
      if (!token) {
        setErrorMessage('Token de autenticação não encontrado. Faça login novamente.');
        return;
      }

      // Usar a data de expiração inserida pelo usuário (quando aplicável)
      let expirationDate = null;
      if (!semExpiracao) {
        expirationDate = new Date(dataExpiracao);
        // Verificar se a data é válida e não é no passado
        if (isNaN(expirationDate.getTime())) {
          setErrorMessage('Data de expiração inválida.');
          return;
        }
        if (expirationDate <= new Date()) {
          setErrorMessage('A data de expiração deve ser no futuro.');
          return;
        }
      }

      const apiKeyData = {
        nome: nomeChave,
        descricao: descricaoChave,
        data_expiracao: semExpiracao ? null : expirationDate.toISOString()
      };

     //console.log('Enviando dados:', apiKeyData);
     //console.log('Headers:', { Authorization: `Bearer ${token}` });

      const response = await api.post(API_CONFIG.ENDPOINTS.GENERATE_API_KEY, apiKeyData);
      
      // Salvar a API Key no localStorage para uso posterior
      localStorage.setItem('apiKey', response.data.key);
      localStorage.setItem('apiKeyInfo', JSON.stringify({
        id: response.data.id,
        nome: response.data.nome,
        expiracao: response.data.datahora_expiracao
      }));

      // Armazenar a chave gerada para exibir no modal de sucesso
      setGeneratedApiKey(response.data.key);
      setShowApiKeyInSuccess(false); // Inicialmente oculta

      setSuccessMessage('API Key gerada com sucesso!');
      setModalNovaChave(false);
      setShowSuccessModal(true);
      
      // Limpar campos
      setNomeChave('');
      setDescricaoChave('');
      setDataExpiracao('');
      setPlano('');
      setSemExpiracao(false);
      
      // Redirecionar para pagamento após um breve delay
    /*  setTimeout(() => {
        navigate('/pagamento');
      }, 1500);*/

    } catch (error) {
     //console.error('Erro ao gerar API Key:', error);
     //console.error('Response:', error.response?.data);
      setErrorMessage('Erro ao gerar API Key. Verifique sua conexão e tente novamente.');
    } finally {
      setIsGenerating(false);
    }
  };

  const styles = {
    ...baseStyles,
    homeContainer: {
      ...baseStyles.homeContainer,
      ...(isDarkMode && baseStyles.homeContainerDark),
      display: 'flex',
      minHeight: '100vh',
      height: '100vh',
      width: isMobile ? '100%' : 'calc(100vw - 240px)',
      flexDirection: isMobile ? 'column' : 'row',
      marginLeft: isMobile ? 0 : 240,
      overflowX: 'hidden',
    },
    mainContent: {
      ...baseStyles.mainContent,
      ...(isDarkMode && baseStyles.mainContentDark),
      padding: isMobile ? '10px 2vw' : '32px 48px',
      minWidth: 0,
      maxWidth: '100%',
      overflowX: 'hidden',
    },
    topBar: {
      ...baseStyles.topBar,
      flexDirection: isMobile ? 'row' : 'row',
      alignItems: 'center',
      gap: 0,
      marginBottom: isMobile ? 16 : 32,
      justifyContent: 'space-between',
      position: 'relative',
      minHeight: isMobile ? 48 : undefined,
    },
    topBarTitle: {
      ...baseStyles.topBarTitle,
      ...(isDarkMode && baseStyles.topBarTitleDark),
      fontSize: isMobile ? '1.1rem' : '1.6rem',
      marginLeft: isMobile ? 0 : 40,
      width: isMobile ? '100%' : 'auto',
      textAlign: isMobile ? 'center' : 'left',
    },
    topBarActions: {
      ...baseStyles.topBarActions,
      flexDirection: isMobile ? 'column' : 'row',
      alignItems: isMobile ? 'stretch' : 'center',
      gap: isMobile ? 8 : 12,
      width: isMobile ? '100%' : 'auto',
      justifyContent: isMobile ? 'flex-start' : 'flex-end',
    },
    searchInput: {
      ...baseStyles.searchInput,
      ...(isDarkMode && baseStyles.searchInputDark),
      width: isMobile ? '100%' : 180,
      fontSize: isMobile ? '0.95rem' : '1rem',
    },
    novaChave: {
      ...baseStyles.novaChave,
      ...(isDarkMode && baseStyles.novaChaveDark),
      width: isMobile ? '100%' : undefined,
      fontSize: isMobile ? '0.95rem' : '1rem',
      padding: isMobile ? '8px 0' : '8px 18px',
    },
    filtrarOrganizar: {
      ...baseStyles.filtrarOrganizar,
      ...(isDarkMode && baseStyles.filtrarOrganizarDark),
      width: isMobile ? '100%' : undefined,
      fontSize: isMobile ? '0.95rem' : '1rem',
      padding: isMobile ? '8px 0' : '8px 14px',
    },
    avatar: {
      ...baseStyles.avatar,
      marginLeft: 0,
      alignSelf: 'auto',
      marginRight: isMobile ? 8 : 0,
    },
    chavesAcesso: {
      ...baseStyles.chavesAcesso,
      marginBottom: isMobile ? 16 : 32,
    },
    cardsChaves: {
      ...baseStyles.cardsChaves,
      flexDirection: isMobile ? 'column' : 'row',
      alignItems: isMobile ? 'center' : 'flex-start',
      gap: isMobile ? 12 : 24,
      width: isMobile ? '100%' : undefined,
      overflowX: isMobile ? 'visible' : 'auto',
      flexWrap: isMobile ? 'wrap' : 'nowrap',
    },
    cardChave: {
      ...baseStyles.cardChave,
      ...(isDarkMode && baseStyles.cardChaveDark),
      width: isMobile ? '100%' : undefined,
      minWidth: isMobile ? 0 : 220,
      alignItems: isMobile ? 'center' : 'flex-start',
      textAlign: isMobile ? 'center' : 'left',
      padding: isMobile ? '16px 8px' : '24px 32px',
      fontSize: isMobile ? '0.98rem' : undefined,
    },
    cardChaveTitulo: {
      ...baseStyles.cardChaveTitulo,
      ...(isDarkMode && baseStyles.cardChaveTituloDark),
      fontSize: isMobile ? '1rem' : '1.1rem',
    },
    cardChaveStatus: {
      ...baseStyles.cardChaveStatus,
      fontSize: isMobile ? '1.3rem' : '2rem',
    },
    cardChaveVerMais: {
      ...baseStyles.cardChaveVerMais,
      ...(isDarkMode && baseStyles.cardChaveVerMaisDark),
      fontSize: isMobile ? '0.9rem' : '0.95rem',
    },
    informacoesUteis: {
      ...baseStyles.informacoesUteis,
      marginTop: isMobile ? 12 : 24,
    },
    infoCard: {
      ...baseStyles.infoCard,
      ...(isDarkMode && baseStyles.infoCardDark),
      padding: isMobile ? '10px 2vw' : '20px 28px',
      maxWidth: isMobile ? '100%' : 480,
    },
    infoImg: {
      ...baseStyles.infoImg,
      maxWidth: isMobile ? '100%' : 400,
    },
    infoDesc: {
      ...baseStyles.infoDesc,
      ...(isDarkMode && baseStyles.infoDescDark),
      fontSize: isMobile ? '0.98rem' : '1.05rem',
    },
    sectionTitle: {
      ...baseStyles.sectionTitle,
      ...(isDarkMode && baseStyles.sectionTitleDark),
      fontSize: isMobile ? '1.1rem' : '1.3rem',
    },
    divider: {
      ...baseStyles.divider,
      ...(isDarkMode && baseStyles.dividerDark),
      width: isMobile ? 'calc(100% + 4vw)' : 'calc(100% + 96px)',
      margin: isMobile ? '12px -2vw 10px -2vw' : '12px -48px 10px -48px',
    },
  };

  return (
    <div style={styles.homeContainer}>
      <Menu onLogout={handleLogout} />
      <main style={styles.mainContent}>
        <header style={styles.topBar}>
          <h1 style={styles.topBarTitle}>Início</h1>
          <div style={styles.avatar}>
            <FaUserCircle size={isMobile ? 26 : 32} />
          </div>
        </header>
        
        <div style={styles.divider} />
        
        <div style={styles.topBarActions}>
          <button style={styles.novaChave} onClick={() => setModalNovaChave(true)}>+ Nova chave</button>
          <button style={styles.filtrarOrganizar}>Filtrar</button>
          <button style={styles.filtrarOrganizar}>Organizar</button>
        </div>
        
        <div style={styles.divider} />
        
        {/* Modal Nova Chave */}
        <Modal open={modalNovaChave} onClose={() => setModalNovaChave(false)}>
          <div style={{
            ...(isDarkMode ? baseStyles.modalContentDark : baseStyles.modalContent),
            padding: '24px',
            borderRadius: '12px',
            minWidth: '500px',
            maxWidth: '90vw'
          }}>
            <h2 style={{ 
              marginTop: 0, 
              marginBottom: 24, 
              fontWeight: 600,
              color: isDarkMode ? '#ffffff' : '#222'
            }}>
              Nova chave
            </h2>
            <form style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
                <div style={{ flex: 1, minWidth: 220, marginBottom: 16 }}>
                  <label style={{ fontWeight: 500, color: isDarkMode ? '#ffffff' : '#222' }}>Nome da chave:</label>
                  <input 
                    type="text" 
                    placeholder="Digite o nome da chave" 
                    value={nomeChave}
                    onChange={(e) => setNomeChave(e.target.value)}
                    style={{ 
                      ...(isDarkMode ? baseStyles.modalInputDark : baseStyles.modalInput),
                      width: '100%', 
                      padding: 8, 
                      borderRadius: 6, 
                      marginTop: 4 
                    }} 
                  />
                </div>
                <div style={{ flex: 1, minWidth: 220, marginBottom: 16 }}>
                  <label style={{ fontWeight: 500, color: isDarkMode ? '#ffffff' : '#222' }}>Descrição:</label>
                  <input 
                    type="text" 
                    placeholder="Digite a descrição da chave" 
                    value={descricaoChave}
                    onChange={(e) => setDescricaoChave(e.target.value)}
                    style={{ 
                      ...(isDarkMode ? baseStyles.modalInputDark : baseStyles.modalInput),
                      width: '100%', 
                      padding: 8, 
                      borderRadius: 6, 
                      marginTop: 4 
                    }} 
                  />
                </div>
              </div>
              <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
                <div style={{ flex: 1, minWidth: 220, marginBottom: 16 }}>
                  <label style={{ fontWeight: 500, color: isDarkMode ? '#ffffff' : '#222', display: 'block', marginBottom: 4 }}>Data de expiração:</label>
                  <input 
                    type="date" 
                    value={semExpiracao ? '' : dataExpiracao}
                    onChange={(e) => setDataExpiracao(e.target.value)}
                    min={new Date().toISOString().split('T')[0]} // Data mínima é hoje
                    style={{ 
                      ...(isDarkMode ? baseStyles.modalInputDark : baseStyles.modalInput),
                      width: '30%', 
                      padding: 8, 
                      borderRadius: 6, 
                      marginTop: 4,
                      opacity: semExpiracao ? 0.6 : 1
                    }}
                    disabled={semExpiracao}
                  />
                  <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <input
                      id="semExpiracao"
                      type="checkbox"
                      checked={semExpiracao}
                      onChange={(e) => {
                        setSemExpiracao(e.target.checked);
                        if (e.target.checked) setDataExpiracao('');
                      }}
                    />
                    <label htmlFor="semExpiracao" style={{ color: isDarkMode ? '#ffffff' : '#222' }}>
                      Sem expiração
                    </label>
                  </div>
                </div>
               {/*
                <div style={{ flex: 1, minWidth: 220, marginBottom: 16 }}>
                  <label style={{ fontWeight: 500, color: isDarkMode ? '#ffffff' : '#222' }}>Selecione o plano:</label>
                  <select 
                    value={plano}
                    onChange={(e) => setPlano(e.target.value)}
                    style={{ 
                      ...(isDarkMode ? baseStyles.modalSelectDark : baseStyles.modalSelect),
                      width: '100%', 
                      padding: 8, 
                      borderRadius: 6, 
                      marginTop: 4 
                    }}
                  >
                    <option value="">Clique para selecionar</option>
                    <option value="basico">Básico</option>
                    <option value="premium">Premium</option>
                  </select>
                  </div>*/}
                </div>
              
              {errorMessage && (
                <div style={{ 
                  background: '#fee', 
                  color: '#c33', 
                  padding: '8px 12px', 
                  borderRadius: 6, 
                  marginBottom: 16, 
                  fontSize: '0.85rem',
                  border: '1px solid #fcc'
                }}>
                  {errorMessage}
                </div>
              )}
              
              {successMessage && (
                <div style={{ 
                  background: '#efe', 
                  color: '#3c3', 
                  padding: '8px 12px', 
                  borderRadius: 6, 
                  marginBottom: 16, 
                  fontSize: '0.85rem',
                  border: '1px solid #cfc'
                }}>
                  {successMessage}
                </div>
              )}
              
              <hr style={{ 
                margin: '24px 0 16px 0', 
                border: 'none', 
                borderTop: `1px solid ${isDarkMode ? '#404040' : '#eee'}` 
              }} />
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
                <button 
                  type="button" 
                  style={{ 
                    ...(isDarkMode ? baseStyles.modalButtonDark : baseStyles.modalButton),
                    border: 'none', 
                    borderRadius: 6, 
                    padding: '10px 24px', 
                    fontWeight: 500, 
                    fontSize: '1rem', 
                    cursor: 'pointer' 
                  }} 
                  onClick={() => setModalNovaChave(false)}
                  disabled={isGenerating}
                >
                  Fechar
                </button>
                <button 
                  type="button" 
                  style={{ 
                    background: isGenerating ? '#ccc' : (isDarkMode ? '#005a7a' : '#007399'), 
                    color: '#fff', 
                    border: 'none', 
                    borderRadius: 6, 
                    padding: '10px 24px', 
                    fontWeight: 500, 
                    fontSize: '1rem', 
                    cursor: isGenerating ? 'not-allowed' : 'pointer' 
                  }} 
                  onClick={generateApiKey}
                  disabled={isGenerating}
                >
                  {isGenerating ? 'Gerando...' : 'Gerar API Key'}
                </button>
              </div>
            </form>
          </div>
                 </Modal>

         {/* Modal de Sucesso */}
         <Modal open={showSuccessModal} onClose={() => setShowSuccessModal(false)}>
           <div style={{
             ...(isDarkMode ? baseStyles.modalContentDark : baseStyles.modalContent),
             padding: '32px',
             borderRadius: '16px',
             minWidth: '450px',
             maxWidth: '90vw',
             textAlign: 'center'
           }}>
             <div style={{
               fontSize: '4rem',
               marginBottom: '16px',
               color: '#28a745'
             }}>
               ✅
             </div>
             <h2 style={{ 
               marginTop: 0, 
               marginBottom: 16, 
               fontWeight: 600,
               color: isDarkMode ? '#ffffff' : '#222',
               fontSize: '1.5rem'
             }}>
               API Key Criada com Sucesso!
             </h2>
             <p style={{
               color: isDarkMode ? '#b0b0b0' : '#666',
               fontSize: '1rem',
               lineHeight: 1.5,
               marginBottom: 24
             }}>
               Sua nova API Key foi gerada e está pronta para uso. 
               Agora você pode fazer análises na tela de Teste de Modelos.
             </p>
             
             {/* Seção da API Key */}
             <div style={{
               background: isDarkMode ? '#1a1a1a' : '#f8f9fa',
               border: `1px solid ${isDarkMode ? '#404040' : '#dee2e6'}`,
               borderRadius: 8,
               padding: 16,
               marginBottom: 24,
               textAlign: 'left'
             }}>
               <div style={{
                 fontSize: '0.9rem',
                 color: isDarkMode ? '#b0b0b0' : '#666',
                 marginBottom: 8,
                 fontWeight: 500
               }}>
                 Sua API Key:
               </div>
               <div style={{
                 background: isDarkMode ? '#2d2d2d' : '#ffffff',
                 border: `1px solid ${isDarkMode ? '#404040' : '#dee2e6'}`,
                 borderRadius: 6,
                 padding: 12,
                 position: 'relative',
                 marginBottom: 8
               }}>
                 <div style={{
                   color: isDarkMode ? '#ffffff' : '#222',
                   fontSize: '0.9rem',
                   fontFamily: 'monospace',
                   wordBreak: 'break-all',
                   marginBottom: 8,
                   minHeight: '1.2rem'
                 }}>
                   {showApiKeyInSuccess ? generatedApiKey : '••••••••••••••••••••••••••••••••••••••••'}
                 </div>
                 <div style={{
                   display: 'flex',
                   gap: 8,
                   alignItems: 'center'
                 }}>
                   <button
                     type="button"
                     onClick={() => setShowApiKeyInSuccess(!showApiKeyInSuccess)}
                     style={{
                       background: 'transparent',
                       border: `1px solid ${isDarkMode ? '#404040' : '#dee2e6'}`,
                       borderRadius: 4,
                       padding: '4px 8px',
                       fontSize: '0.8rem',
                       color: isDarkMode ? '#ffffff' : '#222',
                       cursor: 'pointer',
                       transition: 'all 0.2s'
                     }}
                   >
                     {showApiKeyInSuccess ? 'Ocultar' : 'Mostrar'}
                   </button>
                   <button
                     type="button"
                     onClick={copyGeneratedApiKeyToClipboard}
                     style={{
                       background: isDarkMode ? '#005a7a' : '#007399',
                       border: 'none',
                       borderRadius: 4,
                       padding: '4px 8px',
                       fontSize: '0.8rem',
                       color: '#ffffff',
                       cursor: 'pointer',
                       transition: 'all 0.2s'
                     }}
                   >
                     Copiar
                   </button>
                 </div>
                 {copiedMessage && (
                   <div style={{
                     position: 'absolute',
                     top: -30,
                     left: 0,
                     background: isDarkMode ? '#2d2d2d' : '#f8f9fa',
                     border: `1px solid ${isDarkMode ? '#404040' : '#dee2e6'}`,
                     borderRadius: 4,
                     padding: '4px 8px',
                     fontSize: '0.75rem',
                     color: isDarkMode ? '#ffffff' : '#222',
                     boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                     zIndex: 10
                   }}>
                     {copiedMessage}
                   </div>
                 )}
               </div>
               <div style={{
                 fontSize: '0.8rem',
                 color: isDarkMode ? '#b0b0b0' : '#666',
                 fontStyle: 'italic'
               }}>
                 ⚠️ Guarde esta chave em local seguro. Ela não será exibida novamente.
               </div>
             </div>
             <div style={{
               background: isDarkMode ? '#1a1a1a' : '#f8f9fa',
               border: `1px solid ${isDarkMode ? '#404040' : '#dee2e6'}`,
               borderRadius: 8,
               padding: 16,
               marginBottom: 24,
               textAlign: 'left'
             }}>
               <div style={{
                 fontSize: '0.9rem',
                 color: isDarkMode ? '#b0b0b0' : '#666',
                 marginBottom: 8
               }}>
                 Próximos passos:
               </div>
               <ul style={{
                 margin: 0,
                 paddingLeft: 20,
                 color: isDarkMode ? '#ffffff' : '#222',
                 fontSize: '0.95rem'
               }}>
                 <li>Vá para a tela "Teste de Modelos"</li>
                 <li>Selecione uma API Key disponível</li>
                 <li>Faça upload de suas imagens</li>
                 <li>Execute a análise</li>
               </ul>
             </div>
             <div style={{ display: 'flex', justifyContent: 'center', gap: 12 }}>
              
               <button 
                 type="button" 
                 style={{ 
                   background: isDarkMode ? '#005a7a' : '#007399',
                   color: '#fff', 
                   border: 'none', 
                   borderRadius: 8, 
                   padding: '12px 24px', 
                   fontWeight: 500, 
                   fontSize: '1rem', 
                   cursor: 'pointer',
                   transition: 'all 0.3s ease'
                 }} 
                 onClick={() => {
                   setShowSuccessModal(false);
                   navigate('/teste-modelos');
                 }}
               >
                 Ir para Teste de Modelos
               </button>
             </div>
           </div>
         </Modal>

         {/* Modal de Detalhes da API Key */}
         <Modal open={showApiKeyModal} onClose={() => setShowApiKeyModal(false)}>
           <div style={{
             ...(isDarkMode ? baseStyles.modalContentDark : baseStyles.modalContent),
             padding: '32px',
             borderRadius: '16px',
             minWidth: '500px',
             maxWidth: '90vw',
             textAlign: 'left'
           }}>
             {selectedApiKey && (
               <>
                 <h2 style={{ 
                   marginTop: 0, 
                   marginBottom: 24, 
                   fontWeight: 600,
                   color: isDarkMode ? '#ffffff' : '#222',
                   fontSize: '1.5rem',
                   textAlign: 'center'
                 }}>
                   Detalhes da API Key
                 </h2>
                 
                 <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                   {/* Nome */}
                   <div>
                     <label style={{ 
                       fontWeight: 600, 
                       color: isDarkMode ? '#ffffff' : '#222',
                       fontSize: '1rem',
                       marginBottom: 8,
                       display: 'block'
                     }}>
                       Nome:
                     </label>
                     <div style={{
                       background: isDarkMode ? '#1a1a1a' : '#f8f9fa',
                       border: `1px solid ${isDarkMode ? '#404040' : '#dee2e6'}`,
                       borderRadius: 8,
                       padding: 12,
                       color: isDarkMode ? '#ffffff' : '#222',
                       fontSize: '1rem'
                     }}>
                       {selectedApiKey.nome}
                     </div>
                   </div>

                   {/* Descrição */}
                   <div>
                     <label style={{ 
                       fontWeight: 600, 
                       color: isDarkMode ? '#ffffff' : '#222',
                       fontSize: '1rem',
                       marginBottom: 8,
                       display: 'block'
                     }}>
                       Descrição:
                     </label>
                     <div style={{
                       background: isDarkMode ? '#1a1a1a' : '#f8f9fa',
                       border: `1px solid ${isDarkMode ? '#404040' : '#dee2e6'}`,
                       borderRadius: 8,
                       padding: 12,
                       color: isDarkMode ? '#ffffff' : '#222',
                       fontSize: '1rem'
                     }}>
                       {selectedApiKey.descricao}
                     </div>
                   </div>

                   {/* Status */}
                   <div>
                     <label style={{ 
                       fontWeight: 600, 
                       color: isDarkMode ? '#ffffff' : '#222',
                       fontSize: '1rem',
                       marginBottom: 8,
                       display: 'block'
                     }}>
                       Status:
                     </label>
                     <div style={{
                       background: selectedApiKey.ativa ? '#d4edda' : '#f8d7da',
                       border: `1px solid ${selectedApiKey.ativa ? '#c3e6cb' : '#f5c6cb'}`,
                       borderRadius: 8,
                       padding: 12,
                       color: selectedApiKey.ativa ? '#155724' : '#721c24',
                       fontSize: '1rem',
                       fontWeight: 500,
                       textAlign: 'center'
                     }}>
                       {selectedApiKey.ativa ? '✅ Ativo' : '❌ Inativo'}
                     </div>
                   </div>

                   {/* Data de Criação */}
                   <div>
                     <label style={{ 
                       fontWeight: 600, 
                       color: isDarkMode ? '#ffffff' : '#222',
                       fontSize: '1rem',
                       marginBottom: 8,
                       display: 'block'
                     }}>
                       Data de Criação:
                     </label>
                     <div style={{
                       background: isDarkMode ? '#1a1a1a' : '#f8f9fa',
                       border: `1px solid ${isDarkMode ? '#404040' : '#dee2e6'}`,
                       borderRadius: 8,
                       padding: 12,
                       color: isDarkMode ? '#ffffff' : '#222',
                       fontSize: '1rem'
                     }}>
                       {new Date(selectedApiKey.datahora_criacao).toLocaleDateString('pt-BR', {
                         day: '2-digit',
                         month: '2-digit',
                         year: 'numeric',
                         hour: '2-digit',
                         minute: '2-digit'
                       })}
                     </div>
                   </div>

                   {/* Data de Expiração */}
                   <div>
                     <label style={{ 
                       fontWeight: 600, 
                       color: isDarkMode ? '#ffffff' : '#222',
                       fontSize: '1rem',
                       marginBottom: 8,
                       display: 'block'
                     }}>
                       Data de Expiração:
                     </label>
                     <div style={{
                       background: isDarkMode ? '#1a1a1a' : '#f8f9fa',
                       border: `1px solid ${isDarkMode ? '#404040' : '#dee2e6'}`,
                       borderRadius: 8,
                       padding: 12,
                       color: isDarkMode ? '#ffffff' : '#222',
                       fontSize: '1rem'
                     }}>
                       {selectedApiKey.datahora_expiracao ? 
                         new Date(selectedApiKey.datahora_expiracao).toLocaleDateString('pt-BR', {
                           day: '2-digit',
                           month: '2-digit',
                           year: 'numeric',
                           hour: '2-digit',
                           minute: '2-digit'
                         }) : 
                         'Sem expiração'
                       }
                     </div>
                   </div>

                       </div>

                       <div style={{
                         display: 'flex',
                   justifyContent: 'center', 
                   gap: 12,
                   marginTop: 32 
                       }}>
                         <button
                           type="button"
                           style={{
                       background: '#dc3545',
                       color: '#fff', 
                       border: 'none', 
                       borderRadius: 8, 
                       padding: '12px 24px', 
                       fontWeight: 500, 
                       fontSize: '1rem', 
                             cursor: 'pointer',
                       transition: 'all 0.3s ease'
                           }}
                     onClick={() => setShowDeleteModal(true)}
                         >
                     Deletar
                         </button>
                      
                       </div>
               </>
             )}
           </div>
         </Modal>

         {/* Modal de Confirmação de Delete */}
         <Modal open={showDeleteModal} onClose={() => setShowDeleteModal(false)}>
                         <div style={{
             ...(isDarkMode ? baseStyles.modalContentDark : baseStyles.modalContent),
             padding: '32px',
             borderRadius: '16px',
             minWidth: '450px',
             maxWidth: '90vw',
             textAlign: 'center'
           }}>
             <div style={{
               fontSize: '4rem',
               marginBottom: '16px',
               color: '#dc3545'
             }}>
               ⚠️
                         </div>
             <h2 style={{ 
               marginTop: 0, 
               marginBottom: 16, 
               fontWeight: 600,
               color: isDarkMode ? '#ffffff' : '#222',
               fontSize: '1.5rem'
             }}>
               Deseja realmente deletar?
             </h2>
             <p style={{
               color: isDarkMode ? '#b0b0b0' : '#666',
               fontSize: '1rem',
               lineHeight: 1.5,
               marginBottom: 24
             }}>
               Tem certeza que deseja revogar a API Key <strong>"{selectedApiKey?.nome}"</strong>?
               <br />
               A chave será desativada e não poderá mais ser utilizada.
             </p>
             
             {deleteErrorMessage && (
                 <div style={{ 
                 background: '#fee', 
                 color: '#c33', 
                 padding: '8px 12px', 
                 borderRadius: 6, 
                 marginBottom: 16, 
                 fontSize: '0.85rem',
                 border: '1px solid #fcc'
               }}>
                 {deleteErrorMessage}
               </div>
             )}
             
             <div style={{ display: 'flex', justifyContent: 'center', gap: 12 }}>
                   <button 
                     type="button" 
                     style={{ 
                   background: isDarkMode ? '#404040' : '#f5f6fa',
                   color: isDarkMode ? '#ffffff' : '#222',
                       border: 'none', 
                       borderRadius: 8, 
                   padding: '12px 24px', 
                       fontWeight: 500, 
                       fontSize: '1rem', 
                       cursor: 'pointer',
                       transition: 'all 0.3s ease'
                     }} 
                 onClick={() => setShowDeleteModal(false)}
                 disabled={isDeleting}
               >
                 Cancelar
               </button>
               <button 
                 type="button" 
                 style={{ 
                   background: isDeleting ? '#ccc' : '#dc3545',
                   color: '#fff', 
                   border: 'none', 
                   borderRadius: 8, 
                   padding: '12px 24px', 
                   fontWeight: 500, 
                   fontSize: '1rem', 
                   cursor: isDeleting ? 'not-allowed' : 'pointer',
                   transition: 'all 0.3s ease'
                 }} 
                 onClick={handleDeleteApiKey}
                 disabled={isDeleting}
               >
                 {isDeleting ? 'Deletando...' : 'Sim, Deletar'}
                   </button>
                 </div>
           </div>
         </Modal>

         <section style={styles.chavesAcesso}>
          <h2 style={styles.sectionTitle}>Chaves de Acesso</h2>
          <div style={styles.cardsChaves}>
            {loadingKeys ? (
              <div style={{
                ...styles.cardChave,
                justifyContent: 'center',
                alignItems: 'center',
                minWidth: 200,
                color: isDarkMode ? '#b0b0b0' : '#666'
              }}>
                <div style={{ fontSize: '0.9rem' }}>Carregando chaves...</div>
              </div>
            ) : apiKeys.length === 0 ? (
              <div style={{
                ...styles.cardChave,
                justifyContent: 'center',
                alignItems: 'center',
                minWidth: 200,
                color: isDarkMode ? '#b0b0b0' : '#666'
              }}>
                <div style={{ fontSize: '0.9rem' }}>Nenhuma chave encontrada</div>
              </div>
            ) : (
                             apiKeys.map((apiKey) => (
                 <div 
                   key={apiKey.id} 
                   style={styles.cardChave}
                   onClick={() => handleApiKeyClick(apiKey)}
                 >
                   <div style={styles.cardChaveTitulo}>{apiKey.nome}</div>
                   <div style={{ 
                     ...styles.cardChaveStatus, 
                     ...(apiKey.ativa ? baseStyles.cardChaveStatusAtivo : baseStyles.cardChaveStatusDesativado)
                   }}>
                     {apiKey.ativa ? 'Ativo' : 'Inativo'}
                   </div>
                   <div style={styles.cardChaveVerMais}>
                     {apiKey.datahora_expiracao ? 
                       `Expira: ${new Date(apiKey.datahora_expiracao).toLocaleDateString('pt-BR')}` : 
                       'Sem expiração'
                     }
                   </div>
                   <div style={{
                     ...styles.cardChaveVerMais,
                     marginTop: 4,
                     fontWeight: 500,
                     color: isDarkMode ? '#007399' : '#007399',
                     textAlign: 'center'
                   }}>
                     Ver detalhes
                   </div>
                 </div>
               ))
            )}
          </div>
        </section>
        <section style={styles.informacoesUteis}>
          <h2 style={styles.sectionTitle}>Informações Úteis</h2>
          <div style={styles.infoCard}>
            <img src={ImagemTutorial} alt="Tutorial" style={styles.infoImg} />
            <div style={styles.infoDesc}>
              Como utilizar a plataforma ScannerOral: O Guia.
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;
