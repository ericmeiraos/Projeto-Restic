import React, { useRef, useState } from 'react';
import Menu from '../components/Menu';
import { FaUserCircle, FaCamera, FaPlus, FaUpload, FaCheck, FaTimes, FaSpinner, FaChevronDown, FaKey } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { analysisService, apiKeyService } from '../services/api';
import Modal from '../components/ModalResult';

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
  container: {
    display: 'flex',
    minHeight: '100vh',
    height: '100vh',
    background: 'var(--bg-primary)',
    width: '100%',
    overflow: 'hidden',
  },
  mainContent: {
    flex: 1,
    padding: '12px 20px',
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    width: '100%',
    overflow: 'hidden',
  },
  topBar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 12,
  },
  topBarTitle: {
    fontSize: '1.1rem',
    fontWeight: 500,
    margin: 0,
    textAlign: 'left',
    color: 'var(--text-primary)',
  },
  avatar: {
    marginLeft: 12,
    alignSelf: 'center',
  },
  uploadSection: {
    background: 'var(--bg-secondary)',
    borderRadius: 12,
    boxShadow: 'var(--shadow)',
    padding: '12px 20px',
    width: '100%',
    border: '1px solid var(--border-color)',
    display: 'flex',
    flexDirection: 'column',
    minHeight: 0,
    flex: 1,
    overflow: 'hidden',
  },
  uploadTitle: {
    fontSize: '1.1rem',
    fontWeight: 600,
    marginBottom: 12,
    color: 'var(--text-primary)',
  },
  uploadDescription: {
    fontSize: '0.9rem',
    color: 'var(--text-secondary)',
    marginBottom: 16,
    lineHeight: 1.4,
  },
  uploadArea: {
    border: '2px dashed var(--upload-area-border)',
    borderRadius: 8,
    padding: '8px 6px',
    textAlign: 'center',
    background: 'var(--upload-area-bg)',
    cursor: 'pointer',
    transition: 'border-color 0.2s, background 0.2s',
    marginBottom: 12,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    height: 120,
    overflow: 'hidden',
  },
  uploadAreaHover: {
    border: '2px dashed var(--accent-color)',
    background: 'var(--upload-area-hover)',
  },
  uploadIcon: {
    fontSize: '2rem',
    color: 'var(--accent-color)',
    marginBottom: 8,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  uploadText: {
    fontSize: '0.9rem',
    color: 'var(--text-primary)',
    marginBottom: 4,
  },
  uploadSubtext: {
    fontSize: '0.8rem',
    color: 'var(--text-secondary)',
  },
  buttonRow: {
    display: 'flex',
    gap: 10,
    justifyContent: 'center',
    marginTop: 16,
  },
  button: {
    padding: '10px 20px',
    borderRadius: 6,
    border: 'none',
    fontSize: '0.95rem',
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'background 0.2s',
    display: 'flex',
    alignItems: 'center',
    gap: 6,
  },
  buttonPrimary: {
    background: 'var(--accent-color)',
    color: '#fff',
  },
  buttonSecondary: {
    background: 'var(--button-secondary-bg)',
    color: 'var(--button-secondary-text)',
  },
  buttonDisabled: {
    background: 'var(--button-disabled-bg)',
    color: 'var(--button-disabled-text)',
    cursor: 'not-allowed',
  },
  imagePreview: {
    display: 'flex',
    gap: 6,
    marginTop: 12,
    flexWrap: 'wrap',
    justifyContent: 'center',
    maxHeight: 80,
    overflow: 'hidden',
  },
  imageItem: {
    position: 'relative',
    width: 80,
    height: 80,
    borderRadius: 6,
    overflow: 'hidden',
    border: '2px solid var(--border-color)',
    flexShrink: 0,
  },
  imageItemImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  imageItemRemove: {
    position: 'absolute',
    top: 2,
    right: 2,
    background: 'rgba(255,255,255,0.9)',
    border: 'none',
    borderRadius: '50%',
    width: 20,
    height: 20,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    color: 'var(--error-color)',
    fontSize: '0.7rem',
  },
  modalContent: {
    width: '100%',
    maxWidth: 800,
  },
  modalTitle: {
    fontSize: '1.4rem',
    fontWeight: 600,
    marginBottom: 20,
    color: 'var(--text-primary)',
    textAlign: 'center',
  },
  resultsGrid: {
    display: 'grid',
    gap: 16,
    marginBottom: 20,
  },
  resultItem: {
    background: 'var(--bg-tertiary)',
    borderRadius: 8,
    padding: '16px 20px',
    border: '1px solid var(--border-color)',
  },
  resultHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  resultLabel: {
    fontWeight: 600,
    color: 'var(--text-primary)',
    fontSize: '1rem',
  },
  resultConfidence: {
    background: 'var(--accent-color)',
    color: '#fff',
    padding: '4px 8px',
    borderRadius: 4,
    fontSize: '0.8rem',
    fontWeight: 500,
  },
  resultDescription: {
    color: 'var(--text-secondary)',
    fontSize: '0.9rem',
    lineHeight: 1.4,
  },
  usageCounter: {
    background: 'var(--bg-secondary)',
    borderRadius: 8,
    padding: '12px 16px',
    marginBottom: 16,
    border: '1px solid var(--border-color)',
    textAlign: 'center',
  },
  usageText: {
    fontSize: '0.9rem',
    color: 'var(--text-secondary)',
    marginBottom: 4,
  },
  usageProgress: {
    width: '100%',
    height: 6,
    background: 'var(--border-color)',
    borderRadius: 3,
    overflow: 'hidden',
    marginTop: 6,
  },
  usageProgressBar: {
    height: '100%',
    background: 'var(--accent-color)',
    transition: 'width 0.3s',
  },
  loadingOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'var(--loading-overlay)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
  loadingBox: {
    background: 'var(--bg-secondary)',
    borderRadius: 12,
    padding: '24px 32px',
    textAlign: 'center',
    boxShadow: 'var(--shadow-hover)',
  },
  loadingSpinner: {
    fontSize: '1.8rem',
    color: 'var(--accent-color)',
    marginBottom: 12,
    animation: 'spin 1s linear infinite',
  },
  loadingText: {
    fontSize: '1rem',
    color: 'var(--text-primary)',
    fontWeight: 500,
  },
  errorMessage: {
    background: 'var(--error-color)',
    color: '#fff',
    padding: '8px 12px',
    borderRadius: 6,
    marginTop: 12,
    fontSize: '0.85rem',
    border: '1px solid var(--error-color)',
  },
  successMessage: {
    background: 'var(--success-color)',
    color: '#fff',
    padding: '8px 12px',
    borderRadius: 6,
    marginTop: 12,
    fontSize: '0.85rem',
    border: '1px solid var(--success-color)',
  },
  apiKeySelector: {
    background: 'var(--bg-secondary)',
    borderRadius: 8,
    padding: '12px 16px',
    marginBottom: 12,
    border: '1px solid var(--border-color)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    transition: 'all 0.3s ease',
    boxShadow: 'var(--shadow)',
    width: '100%',
  },
  apiKeySelectorHover: {
    border: '1px solid var(--accent-color)',
    background: 'var(--bg-tertiary)',
    boxShadow: 'var(--shadow-hover)',
  },
  apiKeyInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  apiKeyIcon: {
    color: 'var(--accent-color)',
    fontSize: '1.2rem',
    background: 'rgba(0, 115, 153, 0.1)',
    padding: '8px',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  apiKeyText: {
    fontSize: '1rem',
    color: 'var(--text-primary)',
    fontWeight: 600,
    marginBottom: 4,
  },
  apiKeyStatus: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  apiKeyStatusDot: {
    width: 8,
    height: 8,
    borderRadius: '50%',
    background: 'var(--success-color)',
  },
  apiKeyStatusText: {
    fontSize: '0.8rem',
    color: 'var(--text-secondary)',
    fontWeight: 500,
  },
  apiKeyDropdown: {
    position: 'absolute',
    top: 'calc(100% + 8px)',
    left: 0,
    right: 0,
    background: 'var(--bg-secondary)',
    border: '2px solid var(--border-color)',
    borderRadius: 12,
    boxShadow: 'var(--shadow-hover)',
    zIndex: 1000,
    maxHeight: 300,
    overflow: 'auto',
    backdropFilter: 'blur(10px)',
  },
  apiKeyOption: {
    padding: '16px 20px',
    cursor: 'pointer',
    borderBottom: '1px solid var(--border-color)',
    transition: 'all 0.2s ease',
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  },
  apiKeyOptionHover: {
    background: 'var(--bg-tertiary)',
    transform: 'translateX(2px)',
  },
  apiKeyOptionSelected: {
    background: 'rgba(0, 115, 153, 0.1)',
    color: 'var(--text-primary)',
    borderLeft: '3px solid var(--accent-color)',
  },
  apiKeyOptionIcon: {
    fontSize: '1rem',
    opacity: 0.7,
  },
  apiKeyOptionContent: {
    flex: 1,
  },
  apiKeyOptionName: {
    fontSize: '1rem',
    fontWeight: 600,
    marginBottom: 4,
  },
  apiKeyOptionDesc: {
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
    lineHeight: 1.4,
  },
  apiKeyOptionMeta: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    marginTop: 8,
    flexWrap: 'wrap',
  },
  apiKeyOptionDate: {
    fontSize: '0.75rem',
    color: 'var(--text-secondary)',
    background: 'var(--bg-primary)',
    padding: '3px 8px',
    borderRadius: 4,
    fontWeight: 500,
  },
  apiKeyOptionBadge: {
    fontSize: '0.7rem',
    padding: '2px 6px',
    borderRadius: 4,
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  apiKeyOptionBadgeActive: {
    background: 'var(--success-color)',
    color: '#fff',
  },
  apiKeyOptionBadgeExpired: {
    background: 'var(--error-color)',
    color: '#fff',
  },
};

export default function TesteModelos() {
  const [images, setImages] = useState([]);
  const [imageFiles, setImageFiles] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [results, setResults] = useState(null);
  const [showResultsModal, setShowResultsModal] = useState(false);
  const [usageCount, setUsageCount] = useState(0);
  const [isDragOver, setIsDragOver] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [hasApiKey, setHasApiKey] = useState(false);
  const [availableApiKeys, setAvailableApiKeys] = useState([]);
  const [selectedApiKey, setSelectedApiKey] = useState(null);
  const [showApiKeyDropdown, setShowApiKeyDropdown] = useState(false);
  const fileInput = useRef();
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const handleLogout = () => navigate('/login');

  const MAX_USES = 5;
  const MIN_IMAGES = 1;
  const MAX_IMAGES = 1;

  // Verificar API Key ao carregar o componente
  React.useEffect(() => {
    const apiKey = localStorage.getItem('apiKey');
    setHasApiKey(!!apiKey);
  }, []);

  // Carregar chaves disponíveis ao carregar o componente
  React.useEffect(() => {
    const loadAvailableKeys = async () => {
      try {
        const keys = await apiKeyService.listApiKeys();
        // Filtrar apenas chaves ativas
        const activeKeys = keys.filter(key => key.ativa);
        setAvailableApiKeys(activeKeys);
        
        if (activeKeys.length > 0) {
          // Sempre selecionar a última chave criada (mais recente)
          // Ordenar por data de criação (mais recente primeiro)
          const sortedKeys = activeKeys.sort((a, b) => 
            new Date(b.datahora_criacao) - new Date(a.datahora_criacao)
          );
          
          setSelectedApiKey(sortedKeys[0]); // Primeira após ordenação = mais recente
          setHasApiKey(true);
        } else {
          setHasApiKey(false);
        }
      } catch (error) {
     //console.error('Erro ao carregar chaves disponíveis:', error);
        setHasApiKey(false);
      }
    };
    loadAvailableKeys();
  }, []);

  // Fechar dropdown quando clicar fora
  React.useEffect(() => {
    const handleClickOutside = (event) => {
      if (showApiKeyDropdown && !event.target.closest('.api-key-selector')) {
        setShowApiKeyDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showApiKeyDropdown]);

  const styles = {
    ...baseStyles,
    container: {
      ...baseStyles.container,
      flexDirection: isMobile ? 'column' : 'row',
      marginLeft: isMobile ? 0 : 240,
      width: isMobile ? '100%' : 'calc(100% - 240px)',
      overflow: 'hidden',
    },
    // Estilos para o modal de resultados melhorado
    summarySection: {
      marginBottom: isMobile ? 16 : 20,
      padding: isMobile ? '12px' : '16px',
      background: '#f8f9fa',
      borderRadius: 12,
      border: '1px solid #e0e0e0',
    },
    summaryTitle: {
      fontSize: isMobile ? '1rem' : '1.1rem',
      fontWeight: 600,
      marginBottom: isMobile ? 8 : 12,
      color: '#333',
    },
    summaryGrid: {
      display: 'grid',
      gridTemplateColumns: isMobile ? 'repeat(3, 1fr)' : 'repeat(3, 1fr)',
      gap: isMobile ? 8 : 12,
    },
    summaryCard: {
      textAlign: 'center',
      padding: isMobile ? '8px' : '12px',
      background: '#fff',
      borderRadius: 8,
      border: '1px solid #e0e0e0',
    },
    summaryNumber: {
      fontSize: isMobile ? '1.2rem' : '1.5rem',
      fontWeight: 'bold',
      color: '#007399',
      marginBottom: 4,
    },
    summaryLabel: {
      fontSize: isMobile ? '0.7rem' : '0.8rem',
      color: '#666',
      fontWeight: 500,
    },
    modelsSection: {
      marginBottom: isMobile ? 16 : 20,
    },
    sectionTitle: {
      fontSize: isMobile ? '1rem' : '1.1rem',
      fontWeight: 600,
      marginBottom: isMobile ? 8 : 12,
      color: '#333',
    },
    modelsGrid: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: isMobile ? 6 : 10,
    },
    modelCard: {
      padding: isMobile ? '8px' : '12px',
      background: '#f8f9fa',
      borderRadius: 8,
      border: '1px solid #e0e0e0',
    },
    modelHeader: {
      marginBottom: 12,
    },
    modelName: {
      fontSize: isMobile ? '0.9rem' : '1rem',
      fontWeight: 600,
      color: '#333',
      marginBottom: 4,
    },
    modelClass: {
      fontSize: isMobile ? '0.8rem' : '0.9rem',
      color: '#007399',
      fontWeight: 500,
    },
    modelStats: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
    },
    statItem: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '8px 0',
      borderBottom: '1px solid #e0e0e0',
    },
    statLabel: {
      fontSize: isMobile ? '0.8rem' : '0.9rem',
      color: '#666',
    },
    statValue: {
      fontSize: isMobile ? '0.8rem' : '0.9rem',
      fontWeight: 600,
      color: '#333',
    },
    interpretationSection: {
      marginTop: isMobile ? 16 : 20,
    },
    interpretationContent: {
      padding: isMobile ? '12px' : '16px',
      background: '#f8f9fa',
      borderRadius: 8,
      border: '1px solid #e0e0e0',
      lineHeight: 1.5,
      fontSize: isMobile ? '0.85rem' : '0.9rem',
      color: '#333',
    },
    mainContent: {
      ...baseStyles.mainContent,
      padding: isMobile ? '6px 2vw' : '12px 20px',
      width: '100%',
      overflow: 'hidden',
    },
    topBar: {
      ...baseStyles.topBar,
      marginBottom: isMobile ? 6 : 8,
      flexDirection: 'row',
      minHeight: isMobile ? 28 : undefined,
    },
    topBarTitle: {
      ...baseStyles.topBarTitle,
      fontSize: isMobile ? '0.95rem' : '1.1rem',
      textAlign: isMobile ? 'center' : 'left',
      flex: 1,
    },
    avatar: {
      ...baseStyles.avatar,
      marginLeft: 0,
      marginRight: isMobile ? 6 : 0,
    },
    uploadSection: {
      ...baseStyles.uploadSection,
      padding: isMobile ? '12px 10px' : '12px 20px',
      width: '100%',
      flex: 1,
      overflow: 'hidden',
    },
    uploadTitle: {
      ...baseStyles.uploadTitle,
      fontSize: isMobile ? '1rem' : '1.1rem',
      textAlign: isMobile ? 'center' : 'left',
    },
    uploadDescription: {
      ...baseStyles.uploadDescription,
      textAlign: isMobile ? 'center' : 'left',
    },
    uploadArea: {
      ...baseStyles.uploadArea,
      padding: isMobile ? '6px 4px' : '8px 6px',
      height: isMobile ? 90 : 120,
      overflow: 'hidden',
    },
    uploadIcon: {
      ...baseStyles.uploadIcon,
      fontSize: isMobile ? '2rem' : '2.5rem',
    },
    uploadText: {
      ...baseStyles.uploadText,
      fontSize: isMobile ? '0.9rem' : '1rem',
    },
    buttonRow: {
      ...baseStyles.buttonRow,
      flexDirection: isMobile ? 'column' : 'row',
      gap: isMobile ? 6 : 10,
    },
    button: {
      ...baseStyles.button,
      width: isMobile ? '100%' : undefined,
      justifyContent: 'center',
    },
    imagePreview: {
      ...baseStyles.imagePreview,
      gap: isMobile ? 4 : 6,
      maxHeight: isMobile ? 60 : 80,
      overflow: 'hidden',
    },
    imageItem: {
      ...baseStyles.imageItem,
      width: isMobile ? 60 : 80,
      height: isMobile ? 60 : 80,
    },
    usageCounter: {
      ...baseStyles.usageCounter,
      padding: isMobile ? '8px 12px' : '12px 16px',
    },
    apiKeySelector: {
      ...baseStyles.apiKeySelector,
      padding: isMobile ? '12px 16px' : '12px 16px',
    },
    apiKeyText: {
      ...baseStyles.apiKeyText,
      fontSize: isMobile ? '0.85rem' : '0.9rem',
    },
  };

  const handleFileSelect = (files) => {
    if (files.length === 0) return;
    
    const file = files[0];
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImages([e.target.result]);
        setImageFiles([file]);
        setErrorMessage('');
      };
      reader.readAsDataURL(file);
    } else {
      setErrorMessage('Por favor, selecione apenas arquivos de imagem.');
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    handleFileSelect(files);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleFileInput = (e) => {
    const files = Array.from(e.target.files);
    handleFileSelect(files);
  };

  const removeImage = (index) => {
    setImages([]);
    setImageFiles([]);
    setErrorMessage('');
  };

  const handleApiKeySelect = (apiKey) => {
    setSelectedApiKey(apiKey);
    setShowApiKeyDropdown(false);
    setErrorMessage('');
  };

  const toggleApiKeyDropdown = () => {
    if (availableApiKeys.length > 0) {
      setShowApiKeyDropdown(!showApiKeyDropdown);
    }
  };

  const analyzeImage = async (imageFile) => {
    try {
      // Usar a API Key selecionada
      if (!selectedApiKey) {
        throw new Error('Nenhuma API Key selecionada');
      }
      
      // Obter a API Key do localStorage (que contém a chave completa)
      const apiKey = localStorage.getItem('apiKey');
      if (!apiKey) {
        throw new Error('API Key não encontrada no localStorage');
      }
      
    //console.log('API Key selecionada:', selectedApiKey.nome);
    //console.log('API Key ID:', selectedApiKey.id);
      
      const formData = new FormData();
      formData.append('file', imageFile);
      
      // Usar a função específica para análise com API Key
      const response = await analysisService.analyzeImageWithApiKey(formData, apiKey);
      return response;
    } catch (error) {
   //console.error('Erro na análise:', error);
      throw error;
    }
  };

  const handleAnalyze = async () => {
    if (images.length < MIN_IMAGES) {
      setErrorMessage(`É necessário enviar pelo menos ${MIN_IMAGES} imagem para análise.`);
      return;
    }

    if (usageCount >= MAX_USES) {
      setErrorMessage('Você atingiu o limite de 5 análises gratuitas. Entre em contato para mais informações.');
      return;
    }

    // Verificar se existe API Key selecionada
    if (!selectedApiKey) {
      setErrorMessage('Nenhuma API Key selecionada. Selecione uma chave disponível para continuar.');
      return;
    }

    setIsUploading(true);
    setErrorMessage('');
    setSuccessMessage('');
    setResults(null);
    
    try {
      const result = await analyzeImage(imageFiles[0]);
      setResults([{
        imageIndex: 1,
        ...result
      }]);
      setUsageCount(prev => prev + 1);
      setSuccessMessage('Análise concluída com sucesso!');
      setShowResultsModal(true);
      
    } catch (error) {
   //console.error('Erro na análise:', error);
      
      // Tratamento específico para erro de API Key inválida
      if (error.response?.status === 401) {
        setErrorMessage('API Key inválida ou expirada. Verifique se a chave selecionada está correta.');
      } else {
        setErrorMessage('Erro ao processar a imagem. Verifique sua conexão e tente novamente.');
      }
    } finally {
      setIsUploading(false);
    }
  };

  const remainingUses = MAX_USES - usageCount;
  const usagePercentage = (usageCount / MAX_USES) * 100;

  // Função para formatar texto da IA (converter ** para negrito e \n para quebras de linha)
  const formatAIText = (text) => {
    if (!text) return '';
    
    // Converter múltiplas quebras de linha consecutivas
    // Primeiro, converter \n\n\n... para múltiplas tags <br/>
    let formattedText = text.replace(/\\n\\n\\n+/g, '<br/><br/><br/>');
    
    // Depois, converter \n\n para duas quebras de linha
    formattedText = formattedText.replace(/\\n\\n/g, '<br/><br/>');
    
    // Por fim, converter \n simples para uma quebra de linha
    formattedText = formattedText.replace(/\\n/g, '<br/>');
    
    // Converter **texto** para <br/><strong>texto</strong> (pular linha antes do negrito)
    formattedText = formattedText.replace(/\*\*(.*?)\*\*/g, '<br/><strong>$1</strong>');
    
    return formattedText;
  };

  // Função para processar e organizar os resultados dos modelos
  const processModelResults = (results) => {
    if (!results || !results.model_results) return [];
    
    const processedResults = [];
    
    // Processar cada modelo
    results.model_results.forEach((modelResult) => {
      if (modelResult.status === 'success' && modelResult.response?.predictions?.length > 0) {
        // Agrupar predições por classe
        const predictionsByClass = {};
        
        modelResult.response.predictions.forEach(prediction => {
          if (!predictionsByClass[prediction.class]) {
            predictionsByClass[prediction.class] = [];
          }
          predictionsByClass[prediction.class].push(prediction.confidence);
        });
        
        // Criar resumo para cada classe
        Object.entries(predictionsByClass).forEach(([className, confidences]) => {
          const avgConfidence = confidences.reduce((a, b) => a + b, 0) / confidences.length;
          const maxConfidence = Math.max(...confidences);
          
          processedResults.push({
            model: modelResult.model_name,
            class: className,
            count: confidences.length,
            avgConfidence: avgConfidence,
            maxConfidence: maxConfidence,
            confidences: confidences
          });
        });
      }
    });
    
    return processedResults;
  };

  // Função para formatar nome da classe de forma legível
  const formatClassName = (className) => {
    const classNames = {
      'TEETH_DISCOLORATION': 'Descoloração Dentária',
      'SEVERE_DECAY': 'Cárie Severa',
      'CORONARY_FRACTURE': 'Fratura Coronária',
      'hypodontia': 'Hipodontia',
      'gingivitis': 'Gengivite',
      'normal': 'Normal',
      'front': 'Frontal',
      'Sangramento': 'Sangramento'
    };
    
    return classNames[className] || className;
  };

  // Função para formatar nome do modelo de forma legível
  const formatModelName = (modelName) => {
    const modelNames = {
      'tooth-caries-test-21': 'Detector de Cáries v2.1',
      'caries2-hthbu': 'Detector de Cáries Avançado',
      'dental-caries-demo': 'Demo - Cáries Dentárias',
      'oral-diseases-5ctay': 'Doenças Orais v5',
      'skrips-2': 'Detector de Lesões v2',
      'oral-diseases-q8vaz': 'Doenças Orais v8',
      'gengivite-workflow': 'Detector de Gengivite',
      'lesoes-dentarias-traumaticas': 'Lesões Traumáticas'
    };
    
    return modelNames[modelName] || modelName;
  };

  const formatResults = (results) => {
    if (!results || results.length === 0) return [];
    
    const formattedResults = [];
    
    results.forEach((result, index) => {
      // Exibir apenas interpretação da IA se disponível
      if (result.ai_interpretation) {
        formattedResults.push({
          label: 'Interpretação IA',
          confidence: 100,
          description: result.ai_interpretation,
          model: 'AI Analysis',
          type: 'interpretation'
        });
      }
    });
    
    return formattedResults;
  };

  return (
    <div style={styles.container}>
      <Menu onLogout={handleLogout} />
      <main style={styles.mainContent}>
        <header style={styles.topBar}>
          <h1 style={styles.topBarTitle}>Teste de Modelos</h1>
          <div style={styles.avatar}>
            <FaUserCircle size={isMobile ? 24 : 28} />
          </div>
        </header>
        
        <div
          style={{
            width: isMobile ? 'calc(100% + 4vw)' : 'calc(100% + 64px)',
            height: 2,
            background: 'rgba(0,0,0,0.08)',
            margin: isMobile ? '8px -2vw 8px -2vw' : '8px -32px 8px -32px',
            border: 'none',
          }}
        />

        <div style={styles.usageCounter}>
          <div style={styles.usageText}>
            Análises restantes: <strong>{remainingUses}</strong> de {MAX_USES}
          </div>
          <div style={styles.usageProgress}>
            <div 
              style={{
                ...baseStyles.usageProgressBar,
                width: `${usagePercentage}%`
              }}
            />
          </div>
        </div>

        {/* Seletor de API Key */}
        {hasApiKey && availableApiKeys.length > 0 ? (
          <div style={{ position: 'relative', marginBottom: 12 }} className="api-key-selector">
            <div style={{
              background: 'var(--bg-tertiary)',
              padding: '8px 12px',
              borderRadius: 6,
              marginBottom: 8,
              fontSize: '0.8rem',
              color: 'var(--text-secondary)',
              textAlign: 'center',
              border: '1px solid var(--border-color)'
            }}>
              💡 Selecione qual API Key usar para esta análise. A chave será usada para autenticar a requisição.
            </div>
            <div
              style={{
                ...styles.apiKeySelector,
                ...(showApiKeyDropdown ? baseStyles.apiKeySelectorHover : {})
              }}
              onClick={toggleApiKeyDropdown}
            >
              <div style={baseStyles.apiKeyInfo}>
                <FaKey style={baseStyles.apiKeyIcon} />
                <div>
                  <div style={styles.apiKeyText}>
                    {selectedApiKey ? selectedApiKey.nome : 'Selecionar API Key'}
                  </div>
                                     {selectedApiKey && (
                     <div style={baseStyles.apiKeyOptionDesc}>
                       {selectedApiKey.descricao || 'Sem descrição'}
                     </div>
                   )}
                </div>
              </div>
              <FaChevronDown 
                style={{ 
                  color: 'var(--text-secondary)', 
                  fontSize: '0.8rem',
                  transform: showApiKeyDropdown ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.2s'
                }} 
              />
            </div>
            
            {showApiKeyDropdown && (
              <div style={baseStyles.apiKeyDropdown}>
                {availableApiKeys.map((apiKey) => (
                  <div
                    key={apiKey.id}
                    style={{
                      ...baseStyles.apiKeyOption,
                      ...(selectedApiKey?.id === apiKey.id ? baseStyles.apiKeyOptionSelected : {})
                    }}
                    onClick={() => handleApiKeySelect(apiKey)}
                    onMouseEnter={(e) => {
                      if (selectedApiKey?.id !== apiKey.id) {
                        e.target.style.background = 'var(--bg-tertiary)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (selectedApiKey?.id !== apiKey.id) {
                        e.target.style.background = 'var(--bg-secondary)';
                      }
                    }}
                  >
                    <div style={baseStyles.apiKeyOptionContent}>
                      <div style={baseStyles.apiKeyOptionName}>{apiKey.nome}</div>
                      <div style={baseStyles.apiKeyOptionDesc}>
                        {apiKey.descricao || 'Sem descrição'}
                      </div>
                                             <div style={baseStyles.apiKeyOptionMeta}>
                         {apiKey.datahora_expiracao && (
                           <div style={{
                             ...baseStyles.apiKeyOptionDate,
                             color: new Date(apiKey.datahora_expiracao) < new Date() ? 'var(--error-color)' : 'var(--text-secondary)'
                           }}>
                             Expira: {new Date(apiKey.datahora_expiracao).toLocaleDateString('pt-BR')}
                           </div>
                         )}
                         <div style={{
                           ...baseStyles.apiKeyOptionBadge,
                           ...(apiKey.ativa ? baseStyles.apiKeyOptionBadgeActive : baseStyles.apiKeyOptionBadgeExpired)
                         }}>
                           {apiKey.ativa ? 'Ativa' : 'Inativa'}
                         </div>
                       </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div style={{
            background: 'var(--error-color)',
            color: '#fff',
            padding: '8px 12px',
            borderRadius: 6,
            marginBottom: 12,
            fontSize: '0.85rem',
            textAlign: 'center',
            border: '1px solid transparent'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
              <span>❌ Nenhuma API Key disponível - Gere uma chave na tela inicial</span>
              <button
                onClick={() => navigate('/')}
                style={{
                  background: 'rgba(255,255,255,0.2)',
                  color: '#fff',
                  border: '1px solid rgba(255,255,255,0.3)',
                  borderRadius: 4,
                  padding: '4px 12px',
                  fontSize: '0.8rem',
                  cursor: 'pointer',
                  fontWeight: 500
                }}
              >
                Ir para Tela Inicial
              </button>
            </div>
          </div>
        )}

        <div style={styles.uploadSection}>
          <h2 style={styles.uploadTitle}>Envie sua imagem para teste</h2>
          <p style={styles.uploadDescription}>
            Faça upload de 1 imagem para testar nossos modelos de análise odontológica. 
            Suportamos formatos JPG, PNG e JPEG. Certifique-se de que a imagem esteja nítida 
            e bem iluminada para obter resultados mais precisos.
          </p>
          
          <div
            style={{
              ...styles.uploadArea,
              ...(isDragOver ? baseStyles.uploadAreaHover : {})
            }}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={() => fileInput.current?.click()}
          >
            <FaUpload style={styles.uploadIcon} />
            <div style={styles.uploadText}>
              Arraste e solte sua imagem aqui ou clique para selecionar
            </div>
            <div style={styles.uploadSubtext}>
              1 imagem • Formatos: JPG, PNG, JPEG
            </div>
          </div>

          <input
            ref={fileInput}
            type="file"
            multiple
            accept="image/*"
            style={{ display: 'none' }}
            onChange={handleFileInput}
          />

          {images.length > 0 && (
            <div style={styles.imagePreview}>
              {images.map((image, index) => (
                <div key={index} style={styles.imageItem}>
                  <img src={image} alt={`Imagem ${index + 1}`} style={styles.imageItemImg} />
                  <button
                    style={styles.imageItemRemove}
                    onClick={(e) => {
                      e.stopPropagation();
                      removeImage(index);
                    }}
                  >
                    <FaTimes />
                  </button>
                </div>
              ))}
            </div>
          )}

          {errorMessage && (
            <div style={baseStyles.errorMessage}>
              {errorMessage}
            </div>
          )}

          {successMessage && (
            <div style={baseStyles.successMessage}>
              {successMessage}
            </div>
          )}

          <div style={styles.buttonRow}>
            <button
              style={{
                ...styles.button,
                ...styles.buttonSecondary,
                ...(images.length >= MAX_IMAGES ? styles.buttonDisabled : {})
              }}
              onClick={() => fileInput.current?.click()}
              disabled={images.length >= MAX_IMAGES}
            >
              <FaPlus />
              {images.length === 0 ? 'Adicionar imagem' : 'Trocar imagem'}
            </button>
            <button
              style={{
                ...styles.button,
                ...styles.buttonPrimary,
                ...(images.length < MIN_IMAGES || usageCount >= MAX_USES || !selectedApiKey ? styles.buttonDisabled : {})
              }}
              onClick={handleAnalyze}
              disabled={images.length < MIN_IMAGES || usageCount >= MAX_USES || !selectedApiKey}
            >
              <FaCheck />
              Analisar
            </button>
          </div>
        </div>
      </main>

      {/* Modal de Resultados */}
      <Modal open={showResultsModal} onClose={() => setShowResultsModal(false)}>
        <div style={{
          ...baseStyles.modalContent,
          maxWidth: '100%',
          maxHeight: '100%',
          overflow: 'auto',
          width: '100%',
          padding: isMobile ? '12px' : '20px'
        }}>
          <h2 style={{
            ...baseStyles.modalTitle,
            fontSize: isMobile ? '1.2rem' : '1.4rem',
            marginBottom: isMobile ? 16 : 20
          }}>Resultados da Análise</h2>
          
          {/* Resumo Geral */}
          {results && results.length > 0 && results[0] && (
            <div style={styles.summarySection}>
              <h3 style={styles.summaryTitle}>📊 Resumo da Análise</h3>
              <div style={styles.summaryGrid}>
                <div style={styles.summaryCard}>
                  <div style={styles.summaryNumber}>
                    {results[0].model_results?.length || 0}
                  </div>
                  <div style={styles.summaryLabel}>Modelos Analisados</div>
                </div>
                <div style={styles.summaryCard}>
                  <div style={styles.summaryNumber}>
                    {results[0].model_results?.filter(m => m.status === 'success').length || 0}
                  </div>
                  <div style={styles.summaryLabel}>Modelos com Sucesso</div>
                </div>
                <div style={styles.summaryCard}>
                  <div style={styles.summaryNumber}>
                    {results[0].model_results?.reduce((total, m) => 
                      total + (m.response?.predictions?.length || 0), 0) || 0}
                  </div>
                  <div style={styles.summaryLabel}>Detecções Totais</div>
                </div>
              </div>
            </div>
          )}

          {/* Resultados dos Modelos */}
          {results && results.length > 0 && results[0] && (
            <div style={styles.modelsSection}>
              <h3 style={styles.sectionTitle}>🔍 Detalhes dos Modelos</h3>
              <div style={styles.modelsGrid}>
                {processModelResults(results[0]).map((modelResult, index) => (
                  <div key={index} style={styles.modelCard}>
                    <div style={styles.modelHeader}>
                      <div style={styles.modelName}>{formatModelName(modelResult.model)}</div>
                      <div style={styles.modelClass}>{formatClassName(modelResult.class)}</div>
                    </div>
                    <div style={styles.modelStats}>
                      <div style={styles.statItem}>
                        <span style={styles.statLabel}>Detecções:</span>
                        <span style={styles.statValue}>{modelResult.count}</span>
                      </div>
                      <div style={styles.statItem}>
                        <span style={styles.statLabel}>Confiança Média:</span>
                        <span style={styles.statValue}>{(modelResult.avgConfidence * 100).toFixed(1)}%</span>
                      </div>
                      <div style={styles.statItem}>
                        <span style={styles.statLabel}>Confiança Máxima:</span>
                        <span style={styles.statValue}>{(modelResult.maxConfidence * 100).toFixed(1)}%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Interpretação da IA */}
          {formatResults(results).map((result, index) => (
            <div key={index} style={styles.interpretationSection}>
              <h3 style={styles.sectionTitle}>🤖 Interpretação da IA</h3>
              <div 
                style={styles.interpretationContent}
                dangerouslySetInnerHTML={{ __html: formatAIText(result.description) }}
              />
            </div>
          ))}
        </div>
      </Modal>

      {isUploading && (
        <div style={baseStyles.loadingOverlay}>
          <div style={baseStyles.loadingBox}>
            <FaSpinner style={baseStyles.loadingSpinner} />
            <div style={baseStyles.loadingText}>Analisando imagem...</div>
          </div>
        </div>
      )}
    </div>
  );
} 