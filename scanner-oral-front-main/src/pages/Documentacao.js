import React from 'react';
import Menu from '../components/Menu';
import { FaUserCircle, FaCode, FaBook, FaRocket, FaShieldAlt, FaCog, FaDownload, FaCopy } from 'react-icons/fa';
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
  documentacaoContainer: {
    display: 'flex',
    minHeight: '100vh',
    background: '#f5f6fa',
    transition: 'all 0.3s ease',
  },
  documentacaoContainerDark: {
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
  tabsRow: {
    display: 'flex',
    gap: 12,
    marginBottom: 24,
    width: '100%',
  },
  tab: {
    background: '#f5f6fa',
    color: '#222',
    border: '1px solid #e0e0e0',
    borderRadius: 8,
    padding: '10px 24px',
    fontWeight: 500,
    fontSize: '1rem',
    cursor: 'pointer',
    transition: 'background 0.2s, color 0.2s',
  },
  tabDark: {
    background: '#2d2d2d',
    color: '#ffffff',
    border: '1px solid #404040',
  },
  tabActive: {
    background: '#007399',
    color: '#fff',
    border: '1px solid #007399',
  },
  tabActiveDark: {
    background: '#005a7a',
    border: '1px solid #005a7a',
  },
  contentSection: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: '1.4rem',
    fontWeight: 600,
    marginBottom: 16,
    transition: 'color 0.3s ease',
  },
  sectionTitleDark: {
    color: '#ffffff',
  },
  sectionDescription: {
    fontSize: '1rem',
    color: '#666',
    lineHeight: 1.6,
    marginBottom: 24,
    transition: 'color 0.3s ease',
  },
  sectionDescriptionDark: {
    color: '#b0b0b0',
  },
  codeBlock: {
    background: '#f8f9fa',
    border: '1px solid #e9ecef',
    borderRadius: 8,
    padding: '20px',
    marginBottom: 20,
    fontFamily: 'monospace',
    fontSize: '0.9rem',
    lineHeight: 1.5,
    overflow: 'auto',
    transition: 'all 0.3s ease',
  },
  codeBlockDark: {
    background: '#1a1a1a',
    border: '1px solid #404040',
    color: '#e0e0e0',
  },
  codeHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
    paddingBottom: 8,
    borderBottom: '1px solid #e9ecef',
  },
  codeHeaderDark: {
    borderBottom: '1px solid #404040',
  },
  codeTitle: {
    fontSize: '0.9rem',
    fontWeight: 500,
    color: '#666',
    transition: 'color 0.3s ease',
  },
  codeTitleDark: {
    color: '#b0b0b0',
  },
  copyButton: {
    background: 'transparent',
    border: '1px solid #ddd',
    borderRadius: 4,
    padding: '4px 8px',
    fontSize: '0.8rem',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    transition: 'all 0.3s ease',
  },
  copyButtonDark: {
    border: '1px solid #404040',
    color: '#ffffff',
  },
  copyButtonHover: {
    background: '#f0f0f0',
  },
  copyButtonDarkHover: {
    background: '#2d2d2d',
  },
  infoCard: {
    background: '#fff',
    border: '1px solid #e0e0e0',
    borderRadius: 12,
    padding: '24px',
    marginBottom: 20,
    boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
    transition: 'all 0.3s ease',
  },
  infoCardDark: {
    background: '#2d2d2d',
    border: '1px solid #404040',
    boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
  },
  infoCardTitle: {
    fontSize: '1.1rem',
    fontWeight: 600,
    marginBottom: 8,
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    transition: 'color 0.3s ease',
  },
  infoCardTitleDark: {
    color: '#ffffff',
  },
  infoCardContent: {
    fontSize: '0.95rem',
    color: '#666',
    lineHeight: 1.5,
    transition: 'color 0.3s ease',
  },
  infoCardContentDark: {
    color: '#b0b0b0',
  },
  endpointGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: 20,
    marginBottom: 24,
  },
  endpointCard: {
    background: '#fff',
    border: '1px solid #e0e0e0',
    borderRadius: 8,
    padding: '16px',
    transition: 'all 0.3s ease',
  },
  endpointCardDark: {
    background: '#2d2d2d',
    border: '1px solid #404040',
  },
  endpointMethod: {
    display: 'inline-block',
    padding: '4px 8px',
    borderRadius: 4,
    fontSize: '0.8rem',
    fontWeight: 600,
    marginBottom: 8,
  },
  methodGet: {
    background: '#d4edda',
    color: '#155724',
  },
  methodPost: {
    background: '#d1ecf1',
    color: '#0c5460',
  },
  methodPut: {
    background: '#fff3cd',
    color: '#856404',
  },
  methodDelete: {
    background: '#f8d7da',
    color: '#721c24',
  },
  endpointPath: {
    fontFamily: 'monospace',
    fontSize: '0.9rem',
    color: '#333',
    marginBottom: 8,
    transition: 'color 0.3s ease',
  },
  endpointPathDark: {
    color: '#e0e0e0',
  },
  endpointDescription: {
    fontSize: '0.85rem',
    color: '#666',
    lineHeight: 1.4,
    transition: 'color 0.3s ease',
  },
  endpointDescriptionDark: {
    color: '#b0b0b0',
  },
  downloadSection: {
    background: '#fff',
    border: '1px solid #e0e0e0',
    borderRadius: 12,
    padding: '24px',
    textAlign: 'center',
    transition: 'all 0.3s ease',
  },
  downloadSectionDark: {
    background: '#2d2d2d',
    border: '1px solid #404040',
  },
  downloadButton: {
    background: '#007399',
    color: '#fff',
    border: 'none',
    borderRadius: 8,
    padding: '12px 24px',
    fontSize: '1rem',
    fontWeight: 500,
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    transition: 'all 0.3s ease',
  },
  downloadButtonDark: {
    background: '#005a7a',
  },
  downloadButtonHover: {
    background: '#005a7a',
  },
  downloadButtonDarkHover: {
    background: '#004a66',
  },
};

const tabs = [
  'Sobre a Empresa',
  'Nossos Serviços',
  'Tecnologia',
  //'Equipe',
  //'Contato',
  'API Documentação',
  //'Downloads'
];

const servicos = [
  {
    nome: 'Análise de Imagens Odontológicas',
    descricao: 'Detecção automática de cáries, gengivite e outras condições dentárias',
    icone: '🦷'
  },
  {
    nome: 'Relatórios Detalhados',
    descricao: 'Geração de relatórios completos com visualizações e recomendações',
    icone: '📊'
  },
  {
    nome: 'Integração com Sistemas',
    descricao: 'API para integração com softwares odontológicos existentes',
    icone: '🔗'
  },
 /*{
    nome: 'Suporte Técnico',
    descricao: 'Equipe especializada para suporte e treinamento',
    icone: '🛠️'
  },*/
  {
    nome: 'Treinamento de IA',
    descricao: 'Modelos continuamente atualizados com novos dados',
    icone: '🤖'
  },
  {
    nome: 'Segurança e Privacidade',
    descricao: 'Conformidade com LGPD e padrões internacionais',
    icone: '🔒'
  }
];

const tecnologias = [
  {
    nome: 'Inteligência Artificial',
    descricao: 'Algoritmos de deep learning para análise de imagens odontológicas',
    detalhes: 'Utilizamos redes neurais convolucionais (CNN) treinadas com milhares de imagens para detectar padrões e anomalias dentárias com alta precisão.'
  },
  {
    nome: 'Machine Learning',
    descricao: 'Modelos que aprendem e melhoram continuamente',
    detalhes: 'Nossos modelos são retreinados regularmente com novos dados, garantindo melhorias constantes na precisão e detecção de novos padrões.'
  },
  {
    nome: 'Processamento de Imagem',
    descricao: 'Técnicas avançadas de análise e processamento',
    detalhes: 'Implementamos algoritmos de pré-processamento, segmentação e análise de textura para extrair o máximo de informação das imagens.'
  },
  {
    nome: 'Cloud Computing',
    descricao: 'Infraestrutura escalável e segura',
    detalhes: 'Nossa plataforma roda em infraestrutura cloud de alta disponibilidade, garantindo performance e segurança para todos os usuários.'
  }
];

const Documentacao = () => {
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const { isDarkMode } = useTheme();
  const [activeTab, setActiveTab] = React.useState(0);
  const [copiedCode, setCopiedCode] = React.useState(null);
  
  const handleLogout = () => {
    navigate('/login');
  };

  const copyToClipboard = (code, type) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(type);
    setTimeout(() => setCopiedCode(null), 2000);
  };

    const renderContent = () => {
    switch (activeTab) {
      case 0: // Sobre a Empresa
        return (
          <div style={styles.contentSection}>
            <h2 style={styles.sectionTitle}>Sobre a Scanner Oral</h2>
            <p style={styles.sectionDescription}>
              Somos uma empresa de tecnologia especializada em inteligência artificial aplicada à odontologia. 
              Nossa missão é revolucionar o diagnóstico odontológico através de soluções inovadoras e precisas.
            </p>
            
            <div style={styles.infoCard}>
              <h3 style={styles.infoCardTitle}>
                <FaRocket style={{ color: '#007399' }} />
                Nossa Missão
              </h3>
              <div style={styles.infoCardContent}>
                Transformar a odontologia através da inteligência artificial, fornecendo ferramentas precisas e acessíveis 
                para melhorar o diagnóstico e tratamento odontológico em todo o Brasil.
              </div>
            </div>

            <div style={styles.infoCard}>
              <h3 style={styles.infoCardTitle}>
                <FaShieldAlt style={{ color: '#28a745' }} />
                Nossa Visão
              </h3>
              <div style={styles.infoCardContent}>
                Ser a referência em soluções de IA para odontologia na América Latina, contribuindo para a democratização 
                de tecnologias avançadas de diagnóstico em saúde bucal.
              </div>
            </div>

            <div style={styles.infoCard}>
              <h3 style={styles.infoCardTitle}>
                <FaCog style={{ color: '#ffc107' }} />
                Nossos Valores
              </h3>
              <div style={styles.infoCardContent}>
                • <strong>Inovação:</strong> Buscamos constantemente novas soluções<br/>
                • <strong>Qualidade:</strong> Compromisso com a excelência em tudo que fazemos<br/>
                • <strong>Confiança:</strong> Transparência e ética em nossas relações<br/>
                • <strong>Impacto:</strong> Foco no benefício real para profissionais e pacientes
              </div>
            </div>
          </div>
        );

      case 1: // Nossos Serviços
        return (
          <div style={styles.contentSection}>
            <h2 style={styles.sectionTitle}>Nossos Serviços</h2>
            <p style={styles.sectionDescription}>
              Oferecemos uma gama completa de soluções para profissionais e clínicas odontológicas.
            </p>

            <div style={styles.endpointGrid}>
              {servicos.map((servico, index) => (
                <div key={index} style={styles.endpointCard}>
                  <div style={styles.endpointMethod}>
                    {servico.icone}
                  </div>
                  <div style={styles.endpointPath}>{servico.nome}</div>
                  <div style={styles.endpointDescription}>{servico.descricao}</div>
                </div>
              ))}
            </div>
          </div>
        );

      case 2: // Tecnologia
        return (
          <div style={styles.contentSection}>
            <h2 style={styles.sectionTitle}>Nossa Tecnologia</h2>
            <p style={styles.sectionDescription}>
              Utilizamos as mais avançadas tecnologias para fornecer soluções precisas e confiáveis.
            </p>

            <div style={styles.endpointGrid}>
              {tecnologias.map((tech, index) => (
                <div key={index} style={styles.endpointCard}>
                  <div style={styles.endpointMethod}>
                    <FaCode style={{ color: '#007399' }} />
                  </div>
                  <div style={styles.endpointPath}>{tech.nome}</div>
                  <div style={styles.endpointDescription}>{tech.descricao}</div>
                  <div style={{ ...styles.endpointDescription, marginTop: 8, fontSize: '0.8rem' }}>
                    {tech.detalhes}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

     /* case 3: // Equipe
        return (
          <div style={styles.contentSection}>
            <h2 style={styles.sectionTitle}>Nossa Equipe</h2>
            <p style={styles.sectionDescription}>
              Contamos com profissionais altamente qualificados e apaixonados por tecnologia e odontologia.
            </p>

            <div style={styles.infoCard}>
              <h3 style={styles.infoCardTitle}>
                <FaUserCircle style={{ color: '#007399' }} />
                Liderança Executiva
              </h3>
              <div style={styles.infoCardContent}>
                • <strong>CEO:</strong> Dr. Carlos Silva - Especialista em IA e Empreendedor<br/>
                • <strong>CTO:</strong> Dr. Ana Costa - PhD em Ciência da Computação<br/>
                • <strong>COO:</strong> Dr. Roberto Santos - Especialista em Gestão em Saúde
              </div>
            </div>

            <div style={styles.infoCard}>
              <h3 style={styles.infoCardTitle}>
                <FaCode style={{ color: '#28a745' }} />
                Equipe de Desenvolvimento
              </h3>
              <div style={styles.infoCardContent}>
                • <strong>Engenheiros de IA:</strong> 15 especialistas em machine learning<br/>
                • <strong>Desenvolvedores:</strong> 25 profissionais full-stack<br/>
                • <strong>DevOps:</strong> 8 especialistas em infraestrutura cloud<br/>
                • <strong>QA:</strong> 12 analistas de qualidade
              </div>
            </div>

            <div style={styles.infoCard}>
              <h3 style={styles.infoCardTitle}>
                <FaShieldAlt style={{ color: '#ffc107' }} />
                Equipe Médica e Científica
              </h3>
              <div style={styles.infoCardContent}>
                • <strong>Odontólogos:</strong> 8 especialistas em diferentes áreas<br/>
                • <strong>Pesquisadores:</strong> 12 PhDs em IA e Saúde<br/>
                • <strong>Consultores:</strong> 5 especialistas em regulamentação médica
              </div>
            </div>
          </div>
        );*/

     /* case 4: // Contato
        return (
          <div style={styles.contentSection}>
            <h2 style={styles.sectionTitle}>Entre em Contato</h2>
            <p style={styles.sectionDescription}>
              Estamos aqui para ajudar. Entre em contato conosco através dos canais abaixo.
            </p>

            <div style={styles.infoCard}>
              <h3 style={styles.infoCardTitle}>
                <FaUserCircle style={{ color: '#007399' }} />
                Informações de Contato
              </h3>
              <div style={styles.infoCardContent}>
                • <strong>Email:</strong> contato@scanneroral.com.br<br/>
                • <strong>Telefone:</strong> (11) 3000-0000<br/>
                • <strong>WhatsApp:</strong> (11) 99999-9999<br/>
                • <strong>Horário:</strong> Segunda a Sexta, 8h às 18h
              </div>
            </div>

            <div style={styles.infoCard}>
              <h3 style={styles.infoCardTitle}>
                <FaShieldAlt style={{ color: '#28a745' }} />
                Suporte Técnico
              </h3>
              <div style={styles.infoCardContent}>
                • <strong>Email:</strong> suporte@scanneroral.com.br<br/>
                • <strong>Chat:</strong> Disponível 24/7 na plataforma<br/>
                • <strong>Base de Conhecimento:</strong> docs.scanneroral.com.br<br/>
                • <strong>Status da Plataforma:</strong> status.scanneroral.com.br
              </div>
            </div>

            <div style={styles.infoCard}>
              <h3 style={styles.infoCardTitle}>
                <FaCog style={{ color: '#ffc107' }} />
                Endereço
              </h3>
              <div style={styles.infoCardContent}>
                <strong>Scanner Oral Ltda.</strong><br/>
                Av. Paulista, 1000 - Bela Vista<br/>
                São Paulo - SP, 01310-100<br/>
                Brasil
              </div>
            </div>
          </div>
        );*/

      case 3: // API Documentation
        return (
          <div style={styles.contentSection}>
            <h2 style={styles.sectionTitle}>Documentação da API</h2>
            <p style={styles.sectionDescription}>
              Acesse a documentação completa da nossa API através do Swagger UI. 
              Aqui você encontrará todos os endpoints disponíveis, exemplos de uso e testes interativos.
            </p>

            <div style={styles.infoCard}>
              <h3 style={styles.infoCardTitle}>
                <FaCode style={{ color: '#007399' }} />
                Swagger UI - Documentação Interativa
              </h3>
              <div style={styles.infoCardContent}>
                <p style={{ marginBottom: 16 }}>
                  O Swagger UI oferece uma interface interativa para explorar e testar nossa API. 
                  Você pode visualizar todos os endpoints, parâmetros necessários e fazer testes diretamente na interface.
                </p>
                <div style={{ 
                  background: isDarkMode ? '#1a1a1a' : '#f8f9fa',
                  border: `1px solid ${isDarkMode ? '#404040' : '#dee2e6'}`,
                  borderRadius: 8,
                  padding: 16,
                  marginBottom: 16
                }}>
                  <div style={{ 
                    fontSize: '0.9rem',
                    color: isDarkMode ? '#b0b0b0' : '#666',
                    marginBottom: 8
                  }}>
                    URL do Swagger:
                  </div>
                  <code style={{
                    background: isDarkMode ? '#2d2d2d' : '#fff',
                    border: `1px solid ${isDarkMode ? '#404040' : '#ddd'}`,
                    borderRadius: 4,
                    padding: '8px 12px',
                    fontSize: '0.9rem',
                    color: isDarkMode ? '#e0e0e0' : '#333',
                    display: 'block',
                    wordBreak: 'break-all'
                  }}>
                    http://38.242.202.155:8000/docs
                  </code>
                </div>
                <a 
                  href="http://38.242.202.155:8000/docs" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{
                    background: '#007399',
                    color: '#fff',
                    border: 'none',
                    borderRadius: 8,
                    padding: '12px 24px',
                    fontSize: '1rem',
                    fontWeight: 500,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    textDecoration: 'none',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = '#005a7a';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = '#007399';
                  }}
                >
                  <FaRocket size={16} />
                  Abrir Swagger UI
                </a>
              </div>
            </div>

            <div style={styles.infoCard}>
              <h3 style={styles.infoCardTitle}>
                <FaShieldAlt style={{ color: '#28a745' }} />
                Como Usar a API
              </h3>
              <div style={styles.infoCardContent}>
                <p style={{ marginBottom: 12 }}>
                  <strong>1. Autenticação:</strong> Use sua API Key no header Authorization:
                </p>
                <div style={styles.codeBlock}>
                  <div style={styles.codeHeader}>
                    <span style={styles.codeTitle}>Header de Autenticação</span>
                    <button 
                      style={styles.copyButton}
                      onClick={() => copyToClipboard('Authorization: Bearer SUA_API_KEY_AQUI', 'auth')}
                    >
                      <FaCopy size={12} />
                      {copiedCode === 'auth' ? 'Copiado!' : 'Copiar'}
                    </button>
                  </div>
                  <pre style={{ margin: 0, fontSize: '0.9rem' }}>
{`Authorization: Bearer SUA_API_KEY_AQUI`}
                  </pre>
                </div>

                <p style={{ marginBottom: 12, marginTop: 20 }}>
                  <strong>2. Endpoint de Análise:</strong> Envie imagens para análise:
                </p>
                <div style={styles.codeBlock}>
                  <div style={styles.codeHeader}>
                    <span style={styles.codeTitle}>Exemplo de Requisição</span>
                    <button 
                      style={styles.copyButton}
                      onClick={() => copyToClipboard(`curl -X POST "http://38.242.202.155:8000/analysis/" \\
  -H "Authorization: Bearer SUA_API_KEY_AQUI" \\
  -H "Content-Type: multipart/form-data" \\
  -F "image=@caminho/para/sua/imagem.jpg"`, 'analysis')}
                    >
                      <FaCopy size={12} />
                      {copiedCode === 'analysis' ? 'Copiado!' : 'Copiar'}
                    </button>
                  </div>
                  <pre style={{ margin: 0, fontSize: '0.9rem' }}>
{`curl -X POST "http://38.242.202.155:8000/analysis/" \\
  -H "Authorization: Bearer SUA_API_KEY_AQUI" \\
  -H "Content-Type: multipart/form-data" \\
  -F "image=@caminho/para/sua/imagem.jpg"`}
                  </pre>
                </div>

                <p style={{ marginBottom: 12, marginTop: 20 }}>
                  <strong>3. Resposta da API:</strong> A API retorna um JSON com os resultados:
                </p>
                <div style={styles.codeBlock}>
                  <div style={styles.codeHeader}>
                    <span style={styles.codeTitle}>Exemplo de Resposta</span>
                    <button 
                      style={styles.copyButton}
                      onClick={() => copyToClipboard(`{
  "success": true,
  "analysis_id": "12345",
  "results": [
    {
      "problem": "Cárie",
      "confidence": 0.95,
      "location": "Dente 16"
    }
  ],
  "timestamp": "2024-01-15T10:30:00Z"
}`, 'response')}
                    >
                      <FaCopy size={12} />
                      {copiedCode === 'response' ? 'Copiado!' : 'Copiar'}
                    </button>
                  </div>
                  <pre style={{ margin: 0, fontSize: '0.9rem' }}>
{`{
  "success": true,
  "analysis_id": "12345",
  "results": [
    {
      "problem": "Cárie",
      "confidence": 0.95,
      "location": "Dente 16"
    }
  ],
  "timestamp": "2024-01-15T10:30:00Z"
}`}
                  </pre>
                </div>
              </div>
            </div>

            <div style={styles.infoCard}>
              <h3 style={styles.infoCardTitle}>
                <FaCog style={{ color: '#ffc107' }} />
                Recursos Adicionais
              </h3>
              <div style={styles.infoCardContent}>
                • <strong>Base URL:</strong> http://38.242.202.155:8000<br/>
                • <strong>Formato:</strong> JSON<br/>
                • <strong>Autenticação:</strong> Bearer Token (API Key)<br/>
                • <strong>Rate Limit:</strong> 100 requisições por minuto<br/>
                • <strong>Suporte:</strong> suporte@scanneroral.com.br
              </div>
            </div>
          </div>
        );

      case 6: // Downloads
        return (
          <div style={styles.contentSection}>
            <h2 style={styles.sectionTitle}>Suporte e Recursos</h2>
            <p style={styles.sectionDescription}>
              Encontre ajuda e recursos adicionais para sua integração.
            </p>

            <div style={styles.infoCard}>
              <h3 style={styles.infoCardTitle}>
                <FaBook style={{ color: '#007399' }} />
                Recursos de Aprendizado
              </h3>
              <div style={styles.infoCardContent}>
                • <a href="#" style={{ color: '#007399' }}>Tutoriais passo a passo</a><br/>
                • <a href="#" style={{ color: '#007399' }}>Vídeos explicativos</a><br/>
                • <a href="#" style={{ color: '#007399' }}>Casos de uso reais</a><br/>
                • <a href="#" style={{ color: '#007399' }}>FAQ completo</a>
              </div>
            </div>

            <div style={styles.infoCard}>
              <h3 style={styles.infoCardTitle}>
                <FaShieldAlt style={{ color: '#28a745' }} />
                Comunidade e Suporte
              </h3>
              <div style={styles.infoCardContent}>
                • <a href="#" style={{ color: '#007399' }}>Fórum da comunidade</a><br/>
                • <a href="#" style={{ color: '#007399' }}>Chat de suporte</a><br/>
                • <a href="#" style={{ color: '#007399' }}>Email de suporte</a><br/>
                • <a href="#" style={{ color: '#007399' }}>Status da API</a>
              </div>
            </div>

            <div style={styles.downloadSection}>
              <h3 style={styles.sectionTitle}>Documentação Completa</h3>
              <p style={styles.sectionDescription}>
                Baixe a documentação completa em PDF para referência offline.
              </p>
              <button style={styles.downloadButton}>
                <FaDownload size={16} />
                Baixar PDF
              </button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const styles = {
    documentacaoContainer: {
      ...baseStyles.documentacaoContainer,
      ...(isDarkMode && baseStyles.documentacaoContainerDark),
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
    tabsRow: {
      ...baseStyles.tabsRow,
      flexDirection: isMobile ? 'column' : 'row',
      gap: isMobile ? 8 : 12,
      marginBottom: isMobile ? 16 : 24,
    },
    tab: {
      ...baseStyles.tab,
      ...(isDarkMode && baseStyles.tabDark),
      fontSize: isMobile ? '0.95rem' : '1rem',
      padding: isMobile ? '8px 16px' : '10px 24px',
      width: isMobile ? '100%' : undefined,
      textAlign: isMobile ? 'center' : 'left',
    },
    tabActive: {
      ...baseStyles.tabActive,
      ...(isDarkMode && baseStyles.tabActiveDark),
    },
    divider: {
      ...baseStyles.divider,
      ...(isDarkMode && baseStyles.dividerDark),
      width: isMobile ? 'calc(100% + 4vw)' : 'calc(100% + 96px)',
      margin: isMobile ? '5px -2vw 12px -2vw' : '5px -48px 12px -48px',
    },
    contentSection: {
      ...baseStyles.contentSection,
      marginBottom: isMobile ? 24 : 32,
    },
    sectionTitle: {
      ...baseStyles.sectionTitle,
      ...(isDarkMode && baseStyles.sectionTitleDark),
      fontSize: isMobile ? '1.2rem' : '1.4rem',
      marginBottom: isMobile ? 12 : 16,
    },
    sectionDescription: {
      ...baseStyles.sectionDescription,
      ...(isDarkMode && baseStyles.sectionDescriptionDark),
      fontSize: isMobile ? '0.95rem' : '1rem',
      marginBottom: isMobile ? 20 : 24,
    },
    codeBlock: {
      ...baseStyles.codeBlock,
      ...(isDarkMode && baseStyles.codeBlockDark),
      padding: isMobile ? '16px' : '20px',
      marginBottom: isMobile ? 16 : 20,
      fontSize: isMobile ? '0.85rem' : '0.9rem',
    },
    codeHeader: {
      ...baseStyles.codeHeader,
      ...(isDarkMode && baseStyles.codeHeaderDark),
      marginBottom: isMobile ? 8 : 12,
      paddingBottom: isMobile ? 6 : 8,
    },
    codeTitle: {
      ...baseStyles.codeTitle,
      ...(isDarkMode && baseStyles.codeTitleDark),
      fontSize: isMobile ? '0.85rem' : '0.9rem',
    },
    copyButton: {
      ...baseStyles.copyButton,
      ...(isDarkMode && baseStyles.copyButtonDark),
      padding: isMobile ? '3px 6px' : '4px 8px',
      fontSize: isMobile ? '0.75rem' : '0.8rem',
    },
    infoCard: {
      ...baseStyles.infoCard,
      ...(isDarkMode && baseStyles.infoCardDark),
      padding: isMobile ? '20px' : '24px',
      marginBottom: isMobile ? 16 : 20,
    },
    infoCardTitle: {
      ...baseStyles.infoCardTitle,
      ...(isDarkMode && baseStyles.infoCardTitleDark),
      fontSize: isMobile ? '1rem' : '1.1rem',
      marginBottom: isMobile ? 6 : 8,
    },
    infoCardContent: {
      ...baseStyles.infoCardContent,
      ...(isDarkMode && baseStyles.infoCardContentDark),
      fontSize: isMobile ? '0.9rem' : '0.95rem',
    },
    endpointGrid: {
      ...baseStyles.endpointGrid,
      gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: isMobile ? 16 : 20,
      marginBottom: isMobile ? 20 : 24,
    },
    endpointCard: {
      ...baseStyles.endpointCard,
      ...(isDarkMode && baseStyles.endpointCardDark),
      padding: isMobile ? '14px' : '16px',
    },
    endpointMethod: {
      ...baseStyles.endpointMethod,
      padding: isMobile ? '3px 6px' : '4px 8px',
      fontSize: isMobile ? '0.75rem' : '0.8rem',
      marginBottom: isMobile ? 6 : 8,
    },
    endpointPath: {
      ...baseStyles.endpointPath,
      ...(isDarkMode && baseStyles.endpointPathDark),
      fontSize: isMobile ? '0.85rem' : '0.9rem',
      marginBottom: isMobile ? 6 : 8,
    },
    endpointDescription: {
      ...baseStyles.endpointDescription,
      ...(isDarkMode && baseStyles.endpointDescriptionDark),
      fontSize: isMobile ? '0.8rem' : '0.85rem',
    },
    downloadSection: {
      ...baseStyles.downloadSection,
      ...(isDarkMode && baseStyles.downloadSectionDark),
      padding: isMobile ? '20px' : '24px',
    },
    downloadButton: {
      ...baseStyles.downloadButton,
      ...(isDarkMode && baseStyles.downloadButtonDark),
      padding: isMobile ? '10px 20px' : '12px 24px',
      fontSize: isMobile ? '0.95rem' : '1rem',
    },
  };

  return (
    <div style={styles.documentacaoContainer}>
      <Menu onLogout={handleLogout} />
      <main style={styles.mainContent}>
        <header style={styles.topBar}>
          <h1 style={styles.topBarTitle}>Documentação da Empresa</h1>
          <div style={styles.avatar}>
            <FaUserCircle size={isMobile ? 26 : 32} />
          </div>
        </header>
        
        <div style={styles.divider} />
        
        <div style={styles.tabsRow}>
          {tabs.map((tab, idx) => (
            <button
              key={tab}
              style={{
                ...styles.tab,
                ...(activeTab === idx ? styles.tabActive : {}),
              }}
              onClick={() => setActiveTab(idx)}
            >
              {tab}
            </button>
          ))}
        </div>

        {renderContent()}
      </main>
    </div>
  );
};

export default Documentacao;
