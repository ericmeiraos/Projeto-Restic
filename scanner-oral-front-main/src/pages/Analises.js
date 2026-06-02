import React from 'react';
import Menu from '../components/Menu';
import { FaUserCircle } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts';
import { analyticsService } from '../services/api';

function useIsMobile() {
    const [isMobile, setIsMobile] = React.useState(window.innerWidth <= 768);
    React.useEffect(() => {
      const handleResize = () => setIsMobile(window.innerWidth <= 768);
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }, []);
    return isMobile;
  }

const tabs = [
  'Visão Geral',
  'Doenças',
  'Usuários',
  'Correlação Idade-Doença',
];

const baseStyles = {
  container: {
    display: 'flex',
    minHeight: '100vh',
    background: '#f5f6fa',
    transition: 'all 0.3s ease',
  },
  containerDark: {
    background: '#1a1a1a',
  },
  mainContent: {
    flex: 1,
    padding: '32px 48px',
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    width: '100%',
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
    width: '100%',
    marginBottom: 24,
  },
  topBarTitle: {
    fontSize: '1.3rem',
    fontWeight: 500,
    margin: 0,
    textAlign: 'left',
    transition: 'color 0.3s ease',
  },
  topBarTitleDark: {
    color: '#ffffff',
  },
  avatar: {
    marginLeft: 12,
    alignSelf: 'center',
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
  selectRow: {
    marginBottom: 24,
    width: '100%',
    display: 'flex',
    justifyContent: 'flex-end',
  },
  select: {
    padding: '8px 16px',
    border: '1px solid #d1d5db',
    borderRadius: 6,
    fontSize: '1rem',
    background: '#fff',
    transition: 'all 0.3s ease',
  },
  selectDark: {
    background: '#2d2d2d',
    color: '#ffffff',
    border: '1px solid #404040',
  },
  cardsRow: {
    display: 'flex',
    gap: 24,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  card: {
    background: '#fff',
    borderRadius: 12,
    boxShadow: '0 2px 8px rgba(0,0,0,0.07)',
    padding: '48px 48px 32px 48px',
    minWidth: 480,
    maxWidth: 600,
    width: '100%',
    minHeight: 420,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    border: '1px solid #e0e0e0',
    position: 'relative',
    transition: 'all 0.3s ease',
  },
  cardDark: {
    background: '#2d2d2d',
    border: '1px solid #404040',
    boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
  },
  cardTitle: {
    fontWeight: 500,
    fontSize: '1.08rem',
    marginBottom: 8,
    alignSelf: 'flex-start',
    transition: 'color 0.3s ease',
  },
  cardTitleDark: {
    color: '#ffffff',
  },
  expandIcon: {
    position: 'absolute',
    top: 16,
    right: 16,
    fontSize: 18,
    color: '#888',
    cursor: 'pointer',
    transition: 'color 0.3s ease',
  },
  expandIconDark: {
    color: '#b0b0b0',
  },
  chartPlaceholder: {
    width: 180,
    height: 180,
    background: 'linear-gradient(135deg, #e0e7ef 60%, #f5f6fa 100%)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#888',
    fontWeight: 600,
    fontSize: '1.1rem',
    margin: '0 auto',
    transition: 'all 0.3s ease',
  },
  chartPlaceholderDark: {
    background: 'linear-gradient(135deg, #2d2d2d 60%, #1a1a1a 100%)',
    color: '#b0b0b0',
  },
};

// Cores para os gráficos
const chartColors = {
  primary: '#009fe3',
  secondary: '#3b82f6',
  accent: '#ffb300',
  success: '#43a047',
  warning: '#ff9800',
  info: '#2196f3',
  danger: '#f44336',
  dark: '#757575',
  light: '#e0e0e0'
};

export default function Analises() {
  const [activeTab, setActiveTab] = React.useState(0);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);
  
  // Estados para dados de analytics
  const [overviewData, setOverviewData] = React.useState(null);
  const [diseasesData, setDiseasesData] = React.useState(null);
  const [usersData, setUsersData] = React.useState(null);
  const [diseaseAgeData, setDiseaseAgeData] = React.useState(null);
  
  // Estados para filtros de data
  const [startDate, setStartDate] = React.useState('');
  const [endDate, setEndDate] = React.useState('');
  
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const { isDarkMode } = useTheme();
  const handleLogout = () => navigate('/login');

  // Função para carregar dados de analytics
  const loadAnalyticsData = async () => {
    if (!startDate || !endDate) return;
    
    // Temporariamente desabilitar verificação de token para debug
   //console.log('⚠️ Verificação de token desabilitada para debug');
    
    // // Verificar se o token ainda é válido
    // const token = localStorage.getItem('token');
    // if (!token) {
    //  //console.log('Token não encontrado. Redirecionando para login...');
    //   navigate('/login');
    //   return;
    // }
    
    setLoading(true);
    setError(null);
    
    try {
      // Carregar dados sequencialmente para identificar qual está falhando
     //console.log('Carregando dados de analytics...');
      
     //console.log('1. Carregando overview...');
      const overview = await analyticsService.getOverview(startDate, endDate);
      setOverviewData(overview);
      
     //console.log('2. Carregando diseases...');
      const diseases = await analyticsService.getDiseases(20);
      setDiseasesData(diseases);
      
     //console.log('3. Carregando users...');
      const users = await analyticsService.getUsers();
      setUsersData(users);
      
     //console.log('4. Carregando disease-age correlation...');
      const diseaseAge = await analyticsService.getDiseaseAgeCorrelation();
      setDiseaseAgeData(diseaseAge);
      
     //console.log('Todos os dados carregados com sucesso!');
      
    } catch (err) {
      //console.error('Erro ao carregar dados de analytics:', err);
      
      // Temporariamente desabilitar redirecionamento para debug
     //console.log('⚠️ Redirecionamento por erro 401 desabilitado para debug');
      
      // // Se o erro for 401, redirecionar para login
      // if (err.response?.status === 401) {
      //  //console.log('Token expirado. Redirecionando para login...');
      //   navigate('/login');
      //   return;
      // }
      
      setError('Erro ao carregar dados. Verifique sua conexão e tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  // Função para definir datas com 1 mês de diferença
  const setDefaultDateRange = () => {
    const today = new Date();
    const oneMonthAgo = new Date(today.getFullYear(), today.getMonth() - 1, today.getDate());
    
    setEndDate(today.toISOString().split('T')[0]);
    setStartDate(oneMonthAgo.toISOString().split('T')[0]);
  };

  // Função para formatar nomes das doenças
  const formatDiseaseName = (diseaseName) => {
    const diseaseNames = {
      'TEETH_DISCOLORATION': 'Descoloração Dentária',
      'SEVERE_DECAY': 'Cárie Severa',
      'CORONARY_FRACTURE': 'Fratura Coronária',
      'hypodontia': 'Hipodontia',
      'gingivitis': 'Gengivite',
      'normal': 'Normal',
      'front': 'Frontal',
      'Sangramento': 'Sangramento'
    };
    
    return diseaseNames[diseaseName] || diseaseName;
  };

  // Função para formatar nomes das doenças (versão curta para gráficos)
  const formatDiseaseNameShort = (diseaseName) => {
    const diseaseNames = {
      'TEETH_DISCOLORATION': 'Descoloração',
      'SEVERE_DECAY': 'Cárie Severa',
      'CORONARY_FRACTURE': 'Fratura',
      'hypodontia': 'Hipodontia',
      'gingivitis': 'Gengivite',
      'normal': 'Normal',
      'front': 'Frontal',
      'Sangramento': 'Sangramento'
    };
    
    return diseaseNames[diseaseName] || diseaseName;
  };

  // Carregar dados quando o componente montar ou datas mudarem
  React.useEffect(() => {
    if (startDate && endDate) {
      loadAnalyticsData();
    }
  }, [startDate, endDate]);

  // Verificar autenticação quando o componente montar
  React.useEffect(() => {
    const token = sessionStorage.getItem('token');
   //console.log('🔍 Verificando autenticação...');
   //console.log('Token encontrado:', token ? 'Sim' : 'Não');
   //console.log('Token value:', token);
   //console.log('Token type:', sessionStorage.getItem('tokenType'));
   //console.log('URL atual:', window.location.href);
    
    // Temporariamente desabilitar a verificação de autenticação para debug
   //console.log('⚠️ Verificação de autenticação temporariamente desabilitada para debug');
    setDefaultDateRange();
    
    // if (!token) {
    //  //console.log('❌ Usuário não autenticado. Redirecionando para login...');
    //   window.location.href = '/login';
    //   return;
    // }
    
    ////console.log('✅ Usuário autenticado. Configurando datas...');
    // setDefaultDateRange();
  }, []);

  // Função para renderizar gráficos baseado na aba ativa
  const renderChartsByTab = () => {
    switch (activeTab) {
      case 0: // Visão Geral
        return (
          <>
            {/* Primeira linha */}
            <div style={styles.cardsRow}>
              {/* Card 1: Doenças mais identificadas */}
              <div style={styles.card}>
                <div style={styles.cardTitle}>Doenças mais identificadas</div>
                <span style={styles.expandIcon}>↗</span>
                {loading ? (
                  <div style={styles.chartPlaceholder}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>⏳</div>
                      <div>Carregando...</div>
                    </div>
                  </div>
                ) : overviewData?.top_diseases ? (
                  <ResponsiveContainer width={isMobile ? 240 : 260} height={isMobile ? 240 : 260}>
                    <PieChart>
                      <Pie
                        data={overviewData.top_diseases.map((disease, index) => ({
                          name: formatDiseaseName(disease.disease),
                          value: disease.count,
                          color: Object.values(chartColors)[index % Object.keys(chartColors).length]
                        }))}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={isMobile ? 90 : 110}
                        label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                      >
                        {overviewData.top_diseases.map((disease, index) => (
                          <Cell key={`cell-${index}`} fill={Object.values(chartColors)[index % Object.keys(chartColors).length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value, name) => [value, name]} />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <div style={styles.chartPlaceholder}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>📊</div>
                      <div>Nenhum dado disponível</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Card 2: Distribuição por faixa etária */}
              <div style={styles.card}>
                <div style={styles.cardTitle}>Distribuição por faixa etária</div>
                <span style={styles.expandIcon}>↗</span>
                {loading ? (
                  <div style={styles.chartPlaceholder}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>⏳</div>
                      <div>Carregando...</div>
                    </div>
                  </div>
                ) : overviewData?.age_distribution ? (
                  <ResponsiveContainer width={isMobile ? 300 : 380} height={isMobile ? 240 : 260}>
                    <BarChart data={overviewData.age_distribution}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="age_group" />
                      <YAxis />
                      <Tooltip formatter={(value) => [value, 'Análises']} />
                      <Bar dataKey="count" fill={chartColors.primary} name="Análises" />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div style={styles.chartPlaceholder}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>📊</div>
                      <div>Nenhum dado disponível</div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Segunda linha */}
            <div style={styles.cardsRow}>
              {/* Card 3: Análises por período */}
              <div style={styles.card}>
                <div style={styles.cardTitle}>Análises por período</div>
                <span style={styles.expandIcon}>↗</span>
                {loading ? (
                  <div style={styles.chartPlaceholder}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>⏳</div>
                      <div>Carregando...</div>
                    </div>
                  </div>
                ) : overviewData?.daily_analyses ? (
                  <ResponsiveContainer width={isMobile ? 300 : 380} height={isMobile ? 240 : 260}>
                    <AreaChart data={overviewData.daily_analyses}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis 
                        dataKey="date" 
                        tickFormatter={(date) => new Date(date).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })}
                      />
                      <YAxis />
                      <Tooltip 
                        labelFormatter={(date) => new Date(date).toLocaleDateString('pt-BR', { 
                          day: '2-digit', 
                          month: '2-digit', 
                          year: 'numeric' 
                        })}
                        formatter={(value) => [value, 'Análises']}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="count" 
                        stroke={chartColors.primary} 
                        fill={chartColors.primary} 
                        fillOpacity={0.3}
                        name="Análises"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                ) : (
                  <div style={styles.chartPlaceholder}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>📊</div>
                      <div>Nenhum dado disponível</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Card 4: Distribuição por região */}
              <div style={styles.card}>
                <div style={styles.cardTitle}>Distribuição por região</div>
                <span style={styles.expandIcon}>↗</span>
                {loading ? (
                  <div style={styles.chartPlaceholder}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>⏳</div>
                      <div>Carregando...</div>
                    </div>
                  </div>
                ) : overviewData?.region_distribution ? (
                  <ResponsiveContainer width={isMobile ? 300 : 380} height={isMobile ? 240 : 260}>
                    <PieChart>
                      <Pie
                        data={overviewData.region_distribution.map((region, index) => ({
                          name: region.region,
                          value: region.count,
                          color: Object.values(chartColors)[index % Object.keys(chartColors).length]
                        }))}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={isMobile ? 90 : 110}
                        label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                      >
                        {overviewData.region_distribution.map((region, index) => (
                          <Cell key={`cell-${index}`} fill={Object.values(chartColors)[index % Object.keys(chartColors).length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value, name) => [value, name]} />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <div style={styles.chartPlaceholder}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>📊</div>
                      <div>Nenhum dado disponível</div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Terceira linha */}
            <div style={styles.cardsRow}>
              {/* Card 5: Resumo geral */}
              <div style={styles.card}>
                <div style={styles.cardTitle}>Resumo geral</div>
                <span style={styles.expandIcon}>↗</span>
                {loading ? (
                  <div style={styles.chartPlaceholder}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>⏳</div>
                      <div>Carregando...</div>
                    </div>
                  </div>
                ) : overviewData?.summary ? (
                  <div style={{ 
                    display: 'flex', 
                    flexDirection: 'column', 
                    gap: 16, 
                    width: '100%',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '100%'
                  }}>
                    <div style={{
                      background: chartColors.primary,
                      color: 'white',
                      padding: '16px 24px',
                      borderRadius: 12,
                      textAlign: 'center',
                      minWidth: 200
                    }}>
                      <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: 8 }}>
                        {overviewData.summary.total_analyses || 0}
                      </div>
                      <div>Total de Análises</div>
                    </div>
                    
                    <div style={{
                      background: chartColors.info,
                      color: 'white',
                      padding: '16px 24px',
                      borderRadius: 12,
                      textAlign: 'center',
                      minWidth: 200
                    }}>
                      <div style={{ fontSize: '1rem', fontWeight: 'bold', marginBottom: 4 }}>
                        Período
                      </div>
                      <div style={{ fontSize: '0.9rem' }}>
                        {overviewData.summary.period?.start_date ? 
                          new Date(overviewData.summary.period.start_date).toLocaleDateString('pt-BR') : 'N/A'
                        } a {
                          overviewData.summary.period?.end_date ? 
                          new Date(overviewData.summary.period.end_date).toLocaleDateString('pt-BR') : 'N/A'
                        }
                      </div>
                    </div>
                    
                    {usersData?.summary && (
                      <div style={{
                        background: chartColors.success,
                        color: 'white',
                        padding: '16px 24px',
                        borderRadius: 12,
                        textAlign: 'center',
                        minWidth: 200
                      }}>
                        <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: 8 }}>
                          {usersData.summary.total_users || 0}
                        </div>
                        <div>Usuários Únicos</div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div style={styles.chartPlaceholder}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>📊</div>
                      <div>Nenhum dado disponível</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Card 6: Doenças por região */}
              <div style={styles.card}>
                <div style={styles.cardTitle}>Doenças por região</div>
                <span style={styles.expandIcon}>↗</span>
                {loading ? (
                  <div style={styles.chartPlaceholder}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>⏳</div>
                      <div>Carregando...</div>
                    </div>
                  </div>
                ) : overviewData?.disease_by_region ? (
                  <ResponsiveContainer width={isMobile ? 300 : 380} height={isMobile ? 240 : 260}>
                    <BarChart data={overviewData.disease_by_region.slice(0, 8)}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis 
                        dataKey="disease" 
                        angle={-45}
                        textAnchor="end"
                        height={80}
                        tick={{ fontSize: 10 }}
                        tickFormatter={(value) => formatDiseaseName(value)}
                      />
                      <YAxis />
                      <Tooltip 
                        labelFormatter={(value) => formatDiseaseName(value)}
                        formatter={(value) => [value, 'Detecções']} 
                      />
                      <Bar dataKey="count" fill={chartColors.accent} name="Detecções" />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div style={styles.chartPlaceholder}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>📊</div>
                      <div>Nenhum dado disponível</div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Quarta linha */}
            <div style={styles.cardsRow}>
              {/* Card 7: Doenças por faixa etária */}
              <div style={styles.card}>
                <div style={styles.cardTitle}>Doenças por faixa etária</div>
                <span style={styles.expandIcon}>↗</span>
                {loading ? (
                  <div style={styles.chartPlaceholder}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>⏳</div>
                      <div>Carregando...</div>
                    </div>
                  </div>
                ) : overviewData?.disease_by_age ? (
                  <ResponsiveContainer width={isMobile ? 300 : 380} height={isMobile ? 240 : 260}>
                    <BarChart data={overviewData.disease_by_age.slice(0, 8)}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis 
                        dataKey="disease" 
                        angle={-45}
                        textAnchor="end"
                        height={80}
                        tick={{ fontSize: 10 }}
                        tickFormatter={(value) => formatDiseaseName(value)}
                      />
                      <YAxis />
                      <Tooltip 
                        labelFormatter={(value) => formatDiseaseName(value)}
                        formatter={(value) => [value, 'Detecções']} 
                      />
                      <Bar dataKey="count" fill={chartColors.warning} name="Detecções" />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div style={styles.chartPlaceholder}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>📊</div>
                      <div>Nenhum dado disponível</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Card 8: Resumo das doenças */}
              <div style={styles.card}>
                <div style={styles.cardTitle}>Resumo das doenças</div>
                <span style={styles.expandIcon}>↗</span>
                {loading ? (
                  <div style={styles.chartPlaceholder}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>⏳</div>
                      <div>Carregando...</div>
                    </div>
                  </div>
                ) : overviewData?.top_diseases ? (
                  <div style={{ 
                    display: 'flex', 
                    flexDirection: 'column', 
                    gap: 12, 
                    width: '100%',
                    maxHeight: 240,
                    overflowY: 'auto'
                  }}>
                    {overviewData.top_diseases.slice(0, 8).map((disease, index) => (
                      <div key={index} style={{
                        background: isDarkMode ? '#1a1a1a' : '#f8f9fa',
                        border: `1px solid ${isDarkMode ? '#404040' : '#dee2e6'}`,
                        borderRadius: 8,
                        padding: 12,
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}>
                        <div>
                          <div style={{ fontWeight: 600, marginBottom: 4 }}>
                            {formatDiseaseName(disease.disease)}
                          </div>
                          <div style={{ fontSize: '0.9rem', color: isDarkMode ? '#b0b0b0' : '#666' }}>
                            {disease.count} detecções
                          </div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ 
                            fontSize: '1.2rem', 
                            fontWeight: 'bold', 
                            color: Object.values(chartColors)[index % Object.keys(chartColors).length]
                          }}>
                            {disease.count}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div style={styles.chartPlaceholder}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>📊</div>
                      <div>Nenhum dado disponível</div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </>
        );

      case 1: // Doenças
        return (
          <>
            {/* Primeira linha */}
            <div style={styles.cardsRow}>
              {/* Card 1: Estatísticas das doenças */}
              <div style={styles.card}>
                <div style={styles.cardTitle}>Estatísticas das doenças</div>
                <span style={styles.expandIcon}>↗</span>
                {loading ? (
                  <div style={styles.chartPlaceholder}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>⏳</div>
                      <div>Carregando...</div>
                    </div>
                  </div>
                                 ) : diseasesData?.diseases ? (
                   <ResponsiveContainer width={isMobile ? 300 : 380} height={isMobile ? 240 : 260}>
                     <BarChart data={diseasesData.diseases.slice(0, 8)}>
                       <CartesianGrid strokeDasharray="3 3" />
                       <XAxis 
                         dataKey="disease_name" 
                         angle={-45}
                         textAnchor="end"
                         height={80}
                         tick={{ fontSize: 10 }}
                         tickFormatter={(value) => formatDiseaseNameShort(value)}
                       />
                       <YAxis />
                       <Tooltip 
                         labelFormatter={(value) => formatDiseaseName(value)}
                         formatter={(value, name) => [value, name === 'total_detections' ? 'Detecções' : name]} 
                       />
                       <Bar dataKey="total_detections" fill={chartColors.primary} name="Total de Detecções" />
                     </BarChart>
                   </ResponsiveContainer>
                ) : (
                  <div style={styles.chartPlaceholder}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>📊</div>
                      <div>Nenhum dado disponível</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Card 2: Latência média das doenças */}
              <div style={styles.card}>
                <div style={styles.cardTitle}>Latência média das doenças</div>
                <span style={styles.expandIcon}>↗</span>
                {loading ? (
                  <div style={styles.chartPlaceholder}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>⏳</div>
                      <div>Carregando...</div>
                    </div>
                  </div>
                                 ) : diseasesData?.diseases ? (
                   <ResponsiveContainer width={isMobile ? 300 : 380} height={isMobile ? 240 : 260}>
                     <BarChart data={diseasesData.diseases.filter(d => d.avg_latency).slice(0, 8)}>
                       <CartesianGrid strokeDasharray="3 3" />
                       <XAxis 
                         dataKey="disease_name" 
                         angle={-45}
                         textAnchor="end"
                         height={80}
                         tick={{ fontSize: 10 }}
                         tickFormatter={(value) => formatDiseaseNameShort(value)}
                       />
                       <YAxis />
                       <Tooltip 
                         labelFormatter={(value) => formatDiseaseName(value)}
                         formatter={(value) => [`${value.toFixed(2)}ms`, 'Latência Média']} 
                       />
                       <Bar dataKey="avg_latency" fill={chartColors.warning} name="Latência Média (ms)" />
                     </BarChart>
                   </ResponsiveContainer>
                ) : (
                  <div style={styles.chartPlaceholder}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>📊</div>
                      <div>Nenhum dado disponível</div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Segunda linha */}
            <div style={styles.cardsRow}>
              {/* Card 3: Usuários únicos por doença */}
              <div style={styles.card}>
                <div style={styles.cardTitle}>Usuários únicos por doença</div>
                <span style={styles.expandIcon}>↗</span>
                {loading ? (
                  <div style={styles.chartPlaceholder}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>⏳</div>
                      <div>Carregando...</div>
                    </div>
                  </div>
                                 ) : diseasesData?.diseases ? (
                   <ResponsiveContainer width={isMobile ? 300 : 380} height={isMobile ? 240 : 260}>
                     <BarChart data={diseasesData.diseases.slice(0, 8)}>
                       <CartesianGrid strokeDasharray="3 3" />
                       <XAxis 
                         dataKey="disease_name" 
                         angle={-45}
                         textAnchor="end"
                         height={80}
                         tick={{ fontSize: 10 }}
                         tickFormatter={(value) => formatDiseaseNameShort(value)}
                       />
                       <YAxis />
                       <Tooltip 
                         labelFormatter={(value) => formatDiseaseName(value)}
                         formatter={(value) => [value, 'Usuários Únicos']} 
                       />
                       <Bar dataKey="unique_users" fill={chartColors.success} name="Usuários Únicos" />
                     </BarChart>
                   </ResponsiveContainer>
                ) : (
                  <div style={styles.chartPlaceholder}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>📊</div>
                      <div>Nenhum dado disponível</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Card 4: Timeline de detecções */}
              <div style={styles.card}>
                <div style={styles.cardTitle}>Timeline de detecções</div>
                <span style={styles.expandIcon}>↗</span>
                {loading ? (
                  <div style={styles.chartPlaceholder}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>⏳</div>
                      <div>Carregando...</div>
                    </div>
                  </div>
                ) : diseasesData?.diseases ? (
                  <div style={{ 
                    display: 'flex', 
                    flexDirection: 'column', 
                    gap: 12, 
                    width: '100%',
                    maxHeight: 240,
                    overflowY: 'auto'
                  }}>
                    {diseasesData.diseases.slice(0, 6).map((disease, index) => (
                      <div key={index} style={{
                        background: isDarkMode ? '#1a1a1a' : '#f8f9fa',
                        border: `1px solid ${isDarkMode ? '#404040' : '#dee2e6'}`,
                        borderRadius: 8,
                        padding: 12,
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}>
                                                 <div>
                           <div style={{ fontWeight: 600, marginBottom: 4 }}>{formatDiseaseName(disease.disease_name)}</div>
                           <div style={{ fontSize: '0.9rem', color: isDarkMode ? '#b0b0b0' : '#666' }}>
                             Primeira: {disease.first_detection ? new Date(disease.first_detection).toLocaleDateString('pt-BR') : 'N/A'}
                           </div>
                         </div>
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: chartColors.primary }}>
                            {disease.total_detections}
                          </div>
                          <div style={{ fontSize: '0.8rem', color: isDarkMode ? '#b0b0b0' : '#666' }}>
                            detecções
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div style={styles.chartPlaceholder}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>📊</div>
                      <div>Nenhum dado disponível</div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </>
        );

      case 2: // Usuários
        return (
          <>
            {/* Primeira linha */}
            <div style={styles.cardsRow}>
              {/* Card 1: Resumo de usuários */}
              <div style={styles.card}>
                <div style={styles.cardTitle}>Resumo de usuários</div>
                <span style={styles.expandIcon}>↗</span>
                {loading ? (
                  <div style={styles.chartPlaceholder}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>⏳</div>
                      <div>Carregando...</div>
                    </div>
                  </div>
                ) : usersData?.summary ? (
                  <div style={{ 
                    display: 'flex', 
                    flexDirection: 'column', 
                    gap: 16, 
                    width: '100%',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '100%'
                  }}>
                    <div style={{
                      background: chartColors.primary,
                      color: 'white',
                      padding: '16px 24px',
                      borderRadius: 12,
                      textAlign: 'center',
                      minWidth: 200
                    }}>
                      <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: 8 }}>
                        {usersData.summary.total_users || 0}
                      </div>
                      <div>Total de Usuários</div>
                    </div>
                    
                    <div style={{
                      background: chartColors.success,
                      color: 'white',
                      padding: '16px 24px',
                      borderRadius: 12,
                      textAlign: 'center',
                      minWidth: 200
                    }}>
                      <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: 8 }}>
                        {usersData.summary.registered_users || 0}
                      </div>
                      <div>Usuários Registrados</div>
                    </div>

                    <div style={{
                      background: chartColors.warning,
                      color: 'white',
                      padding: '16px 24px',
                      borderRadius: 12,
                      textAlign: 'center',
                      minWidth: 200
                    }}>
                      <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: 8 }}>
                        {usersData.summary.anonymous_users || 0}
                      </div>
                      <div>Usuários Anônimos</div>
                    </div>

                    <div style={{
                      background: chartColors.info,
                      color: 'white',
                      padding: '16px 24px',
                      borderRadius: 12,
                      textAlign: 'center',
                      minWidth: 200
                    }}>
                      <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: 8 }}>
                        {usersData.summary.avg_analyses_per_user?.toFixed(1) || 0}
                      </div>
                      <div>Média de Análises/Usuário</div>
                    </div>
                  </div>
                ) : (
                  <div style={styles.chartPlaceholder}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>📊</div>
                      <div>Nenhum dado disponível</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Card 2: Top usuários por análises */}
              <div style={styles.card}>
                <div style={styles.cardTitle}>Top usuários por análises</div>
                <span style={styles.expandIcon}>↗</span>
                {loading ? (
                  <div style={styles.chartPlaceholder}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>⏳</div>
                      <div>Carregando...</div>
                    </div>
                  </div>
                ) : usersData?.top_users ? (
                  <ResponsiveContainer width={isMobile ? 300 : 380} height={isMobile ? 240 : 260}>
                    <BarChart data={usersData.top_users.slice(0, 8)}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis 
                        dataKey="name" 
                        angle={-45}
                        textAnchor="end"
                        height={80}
                        tick={{ fontSize: 10 }}
                      />
                      <YAxis />
                      <Tooltip formatter={(value) => [value, 'Análises']} />
                      <Bar dataKey="analysis_count" fill={chartColors.info} name="Análises" />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div style={styles.chartPlaceholder}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>📊</div>
                      <div>Nenhum dado disponível</div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Segunda linha */}
            <div style={styles.cardsRow}>
              {/* Card 3: Distribuição de usuários */}
              <div style={styles.card}>
                <div style={styles.cardTitle}>Distribuição de usuários</div>
                <span style={styles.expandIcon}>↗</span>
                {loading ? (
                  <div style={styles.chartPlaceholder}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>⏳</div>
                      <div>Carregando...</div>
                    </div>
                  </div>
                ) : usersData?.summary ? (
                  <ResponsiveContainer width={isMobile ? 300 : 380} height={isMobile ? 240 : 260}>
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'Registrados', value: usersData.summary.registered_users || 0, color: chartColors.success },
                          { name: 'Anônimos', value: usersData.summary.anonymous_users || 0, color: chartColors.warning }
                        ]}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={isMobile ? 90 : 110}
                        label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                      >
                        <Cell fill={chartColors.success} />
                        <Cell fill={chartColors.warning} />
                      </Pie>
                      <Tooltip formatter={(value, name) => [value, name]} />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <div style={styles.chartPlaceholder}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>📊</div>
                      <div>Nenhum dado disponível</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Card 4: Atividade recente dos usuários */}
              <div style={styles.card}>
                <div style={styles.cardTitle}>Atividade recente dos usuários</div>
                <span style={styles.expandIcon}>↗</span>
                {loading ? (
                  <div style={styles.chartPlaceholder}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>⏳</div>
                      <div>Carregando...</div>
                    </div>
                  </div>
                ) : usersData?.top_users ? (
                  <div style={{ 
                    display: 'flex', 
                    flexDirection: 'column', 
                    gap: 12, 
                    width: '100%',
                    maxHeight: 240,
                    overflowY: 'auto'
                  }}>
                    {usersData.top_users.slice(0, 6).map((user, index) => (
                      <div key={index} style={{
                        background: isDarkMode ? '#1a1a1a' : '#f8f9fa',
                        border: `1px solid ${isDarkMode ? '#404040' : '#dee2e6'}`,
                        borderRadius: 8,
                        padding: 12,
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}>
                        <div>
                          <div style={{ fontWeight: 600, marginBottom: 4 }}>{user.name}</div>
                          <div style={{ fontSize: '0.9rem', color: isDarkMode ? '#b0b0b0' : '#666' }}>
                            Última análise: {user.last_analysis ? new Date(user.last_analysis).toLocaleDateString('pt-BR') : 'N/A'}
                          </div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: chartColors.info }}>
                            {user.analysis_count}
                          </div>
                          <div style={{ fontSize: '0.8rem', color: isDarkMode ? '#b0b0b0' : '#666' }}>
                            análises
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div style={styles.chartPlaceholder}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>📊</div>
                      <div>Nenhum dado disponível</div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </>
        );

      case 3: // Correlação Idade-Doença
        return (
          <>
            {/* Primeira linha */}
            <div style={styles.cardsRow}>
              {/* Card 1: Correlação doença-idade */}
              <div style={styles.card}>
                <div style={styles.cardTitle}>Correlação doença-idade</div>
                <span style={styles.expandIcon}>↗</span>
                {loading ? (
                  <div style={styles.chartPlaceholder}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>⏳</div>
                      <div>Carregando...</div>
                    </div>
                  </div>
                                 ) : diseaseAgeData?.correlation_data ? (
                   <ResponsiveContainer width={isMobile ? 300 : 380} height={isMobile ? 240 : 260}>
                     <BarChart data={diseaseAgeData.correlation_data.slice(0, 8)}>
                       <CartesianGrid strokeDasharray="3 3" />
                       <XAxis 
                         dataKey="disease_name" 
                         angle={-45}
                         textAnchor="end"
                         height={80}
                         tick={{ fontSize: 10 }}
                         tickFormatter={(value) => formatDiseaseNameShort(value)}
                       />
                       <YAxis />
                       <Tooltip 
                         labelFormatter={(value) => formatDiseaseName(value)}
                         formatter={(value, name) => [value, name === 'count' ? 'Detecções' : name]} 
                       />
                       <Bar dataKey="count" fill={chartColors.primary} name="Detecções" />
                     </BarChart>
                   </ResponsiveContainer>
                ) : (
                  <div style={styles.chartPlaceholder}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>📊</div>
                      <div>Nenhum dado disponível</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Card 2: Resumo por faixa etária */}
              <div style={styles.card}>
                <div style={styles.cardTitle}>Resumo por faixa etária</div>
                <span style={styles.expandIcon}>↗</span>
                {loading ? (
                  <div style={styles.chartPlaceholder}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>⏳</div>
                      <div>Carregando...</div>
                    </div>
                  </div>
                ) : diseaseAgeData?.age_group_summaries ? (
                  <div style={{ 
                    display: 'flex', 
                    flexDirection: 'column', 
                    gap: 12, 
                    width: '100%',
                    maxHeight: 240,
                    overflowY: 'auto'
                  }}>
                    {Object.entries(diseaseAgeData.age_group_summaries).map(([ageGroup, diseases], index) => (
                      <div key={index} style={{
                        background: isDarkMode ? '#1a1a1a' : '#f8f9fa',
                        border: `1px solid ${isDarkMode ? '#404040' : '#dee2e6'}`,
                        borderRadius: 8,
                        padding: 12
                      }}>
                        <div style={{ fontWeight: 600, marginBottom: 8, color: chartColors.primary }}>
                          Faixa {ageGroup}
                        </div>
                        {diseases.map((disease, dIndex) => (
                          <div key={dIndex} style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: 4,
                            fontSize: '0.9rem'
                          }}>
                                                         <span>{formatDiseaseName(disease.disease)}</span>
                             <span style={{ 
                               fontWeight: 'bold',
                               color: disease.rank === 1 ? chartColors.success : 
                                      disease.rank === 2 ? chartColors.warning : chartColors.info
                             }}>
                               {disease.count} ({disease.rank}º)
                             </span>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div style={styles.chartPlaceholder}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>📊</div>
                      <div>Nenhum dado disponível</div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Segunda linha */}
            <div style={styles.cardsRow}>
              {/* Card 3: Percentuais por faixa etária */}
              <div style={styles.card}>
                <div style={styles.cardTitle}>Percentuais por faixa etária</div>
                <span style={styles.expandIcon}>↗</span>
                {loading ? (
                  <div style={styles.chartPlaceholder}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>⏳</div>
                      <div>Carregando...</div>
                    </div>
                  </div>
                ) : diseaseAgeData?.correlation_data ? (
                  <ResponsiveContainer width={isMobile ? 300 : 380} height={isMobile ? 240 : 260}>
                    <BarChart data={diseaseAgeData.correlation_data.slice(0, 8)}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis 
                        dataKey="age_group" 
                        angle={-45}
                        textAnchor="end"
                        height={80}
                        tick={{ fontSize: 10 }}
                      />
                      <YAxis />
                      <Tooltip formatter={(value) => [`${value}%`, 'Percentual na faixa etária']} />
                      <Bar dataKey="percentage_in_age_group" fill={chartColors.accent} name="Percentual na faixa etária (%)" />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div style={styles.chartPlaceholder}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>📊</div>
                      <div>Nenhum dado disponível</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Card 4: Insights da correlação */}
              <div style={styles.card}>
                <div style={styles.cardTitle}>Insights da correlação</div>
                <span style={styles.expandIcon}>↗</span>
                {loading ? (
                  <div style={styles.chartPlaceholder}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>⏳</div>
                      <div>Carregando...</div>
                    </div>
                  </div>
                ) : diseaseAgeData?.insights ? (
                  <div style={{ 
                    display: 'flex', 
                    flexDirection: 'column', 
                    gap: 16, 
                    width: '100%',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '100%'
                  }}>
                    <div style={{
                      background: chartColors.primary,
                      color: 'white',
                      padding: '16px 24px',
                      borderRadius: 12,
                      textAlign: 'center',
                      minWidth: 200
                    }}>
                      <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: 8 }}>
                        {diseaseAgeData.insights.total_correlations || 0}
                      </div>
                      <div>Total de Correlações</div>
                    </div>
                    
                    <div style={{
                      background: chartColors.success,
                      color: 'white',
                      padding: '16px 24px',
                      borderRadius: 12,
                      textAlign: 'center',
                      minWidth: 200
                    }}>
                      <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: 8 }}>
                        {diseaseAgeData.insights.age_groups_analyzed || 0}
                      </div>
                      <div>Faixas Etárias Analisadas</div>
                    </div>

                    <div style={{
                      background: chartColors.info,
                      color: 'white',
                      padding: '16px 24px',
                      borderRadius: 12,
                      textAlign: 'center',
                      minWidth: 200
                    }}>
                      <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: 8 }}>
                        {diseaseAgeData.insights.diseases_analyzed || 0}
                      </div>
                      <div>Doenças Analisadas</div>
                    </div>
                  </div>
                ) : (
                  <div style={styles.chartPlaceholder}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>📊</div>
                      <div>Nenhum dado disponível</div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </>
        );

      default:
        return null;
    }
  };

  const styles = {
    ...baseStyles,
    container: {
      ...baseStyles.container,
      ...(isDarkMode && baseStyles.containerDark),
      flexDirection: isMobile ? 'column' : 'row',
      marginLeft: isMobile ? 0 : 240, // Margem para o menu fixo no desktop
      width: isMobile ? '100%' : 'calc(100% - 240px)', // Largura ajustada para o espaço disponível
    },
    mainContent: {
      ...baseStyles.mainContent,
      ...(isDarkMode && baseStyles.mainContentDark),
      padding: isMobile ? '16px 2vw' : '32px 48px',
    },
    topBar: {
      ...baseStyles.topBar,
      marginBottom: isMobile ? 16 : 24,
      flexDirection: 'row',
      minHeight: isMobile ? 48 : undefined,
    },
    topBarTitle: {
      ...baseStyles.topBarTitle,
      ...(isDarkMode && baseStyles.topBarTitleDark),
      fontSize: isMobile ? '1.1rem' : '1.3rem',
      textAlign: isMobile ? 'center' : 'left',
      flex: 1,
    },
    avatar: {
      ...baseStyles.avatar,
      marginLeft: 0,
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
    selectRow: {
      ...baseStyles.selectRow,
      marginBottom: isMobile ? 16 : 24,
      justifyContent: isMobile ? 'center' : 'flex-end',
    },
    select: {
      ...baseStyles.select,
      ...(isDarkMode && baseStyles.selectDark),
      fontSize: isMobile ? '0.95rem' : '1rem',
      width: isMobile ? '100%' : undefined,
    },
    cardsRow: {
      ...baseStyles.cardsRow,
      flexDirection: isMobile ? 'column' : 'row',
      gap: isMobile ? 16 : 24,
      alignItems: isMobile ? 'center' : 'flex-start',
    },
    card: {
      ...baseStyles.card,
      ...(isDarkMode && baseStyles.cardDark),
      width: isMobile ? '100%' : undefined,
      minWidth: isMobile ? 0 : 480,
      maxWidth: isMobile ? '100%' : 600,
      padding: isMobile ? '24px 16px 20px 16px' : '48px 48px 32px 48px',
      minHeight: isMobile ? 320 : 420,
    },
    cardTitle: {
      ...baseStyles.cardTitle,
      ...(isDarkMode && baseStyles.cardTitleDark),
      fontSize: isMobile ? '1rem' : '1.08rem',
      textAlign: isMobile ? 'center' : 'left',
      alignSelf: isMobile ? 'center' : 'flex-start',
    },
    expandIcon: {
      ...baseStyles.expandIcon,
      ...(isDarkMode && baseStyles.expandIconDark),
      top: isMobile ? 12 : 16,
      right: isMobile ? 12 : 16,
      fontSize: isMobile ? 16 : 18,
    },
  };

  return (
    <div style={styles.container}>
      <Menu onLogout={handleLogout} />
      <main style={styles.mainContent}>
        <header style={styles.topBar}>
        <h1 style={styles.topBarTitle}>Análises: Céu da Boca</h1>
          <div style={styles.avatar}>
            <FaUserCircle size={isMobile ? 26 : 32} />
          </div>
        </header>
        <div
          style={{
            width: isMobile ? 'calc(100% + 4vw)' : 'calc(100% + 96px)', // 48px de cada lado no desktop
            height: 2,
            background: isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)',
            margin: isMobile ? '12px -2vw 10px -2vw' : '12px -48px 10px -48px',
            border: 'none',
          }}
        />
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
            <div
              style={{
                width: isMobile ? 'calc(100% + 4vw)' : 'calc(100% + 96px)', // 48px de cada lado no desktop
                height: 2,
                background: isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)',
                margin: isMobile ? '5px -2vw 2px -2vw' : '5px -48px 2px -48px',
                border: 'none',
              }}
            />
        <div style={styles.selectRow}>
          <div style={{
            display: 'flex',
            gap: 16,
            alignItems: 'center',
            flexWrap: 'wrap'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <label style={{
                fontSize: '0.9rem',
                fontWeight: 500,
                color: isDarkMode ? '#ffffff' : '#333'
              }}>
                Data Início:
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                style={{
                  ...styles.select,
                  padding: '8px 12px',
                  minWidth: 140
                }}
              />
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <label style={{
                fontSize: '0.9rem',
                fontWeight: 500,
                color: isDarkMode ? '#ffffff' : '#333'
              }}>
                Data Fim:
              </label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                style={{
                  ...styles.select,
                  padding: '8px 12px',
                  minWidth: 140
                }}
              />
            </div>
            
                         <button
               onClick={setDefaultDateRange}
               style={{
                 ...styles.select,
                 background: chartColors.primary,
                 color: 'white',
                 border: 'none',
                 padding: '8px 16px',
                 cursor: 'pointer',
                 fontWeight: 500,
                 marginTop: 20
               }}
             >
               Resetar para 1 mês
             </button>
             
             <button
               onClick={() => {
                 const token = sessionStorage.getItem('token');
                //console.log('Token atual:', token);
                //console.log('Token type:', sessionStorage.getItem('tokenType'));
                 alert(`Token: ${token ? 'Presente' : 'Ausente'}\nToken Type: ${sessionStorage.getItem('tokenType') || 'N/A'}`);
               }}
               style={{
                 ...styles.select,
                 background: chartColors.warning,
                 color: 'white',
                 border: 'none',
                 padding: '8px 16px',
                 cursor: 'pointer',
                 fontWeight: 500,
                 marginTop: 20
               }}
             >
               Verificar Token
             </button>
          </div>
        </div>
        {error && (
          <div style={{
            background: '#fee',
            color: '#c33',
            padding: '12px 16px',
            borderRadius: 8,
            marginBottom: 24,
            border: '1px solid #fcc',
            textAlign: 'center'
          }}>
            {error}
          </div>
        )}

        {renderChartsByTab()}
      </main>
    </div>
  );
} 