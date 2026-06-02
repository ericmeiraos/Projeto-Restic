import React from 'react';
import Menu from '../components/Menu';
import { FaUserCircle, FaCreditCard, FaMoneyBillWave, FaFilter, FaSearch, FaDownload, FaEye, FaEdit, FaTrash, FaPlus } from 'react-icons/fa';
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
  pagamentosContainer: {
    display: 'flex',
    minHeight: '100vh',
    background: '#f5f6fa',
    transition: 'all 0.3s ease',
  },
  pagamentosContainerDark: {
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
  statsGrid: {
    display: 'flex',
    gap: 20,
    marginBottom: 32,
    justifyContent: 'space-between',
  },
  statCard: {
    background: '#fff',
    border: '1px solid #e0e0e0',
    borderRadius: 12,
    padding: '24px',
    textAlign: 'center',
    transition: 'all 0.3s ease',
  },
  statCardDark: {
    background: '#2d2d2d',
    border: '1px solid #404040',
  },
  statValue: {
    fontSize: '2rem',
    fontWeight: 700,
    marginBottom: 8,
    transition: 'color 0.3s ease',
  },
  statValueDark: {
    color: '#ffffff',
  },
  statLabel: {
    fontSize: '0.9rem',
    color: '#666',
    transition: 'color 0.3s ease',
  },
  statLabelDark: {
    color: '#b0b0b0',
  },
  filtersRow: {
    display: 'flex',
    gap: 16,
    marginBottom: 24,
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  filterGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  filterLabel: {
    fontSize: '0.9rem',
    fontWeight: 500,
    color: '#333',
    transition: 'color 0.3s ease',
  },
  filterLabelDark: {
    color: '#e0e0e0',
  },
  filterSelect: {
    padding: '8px 12px',
    border: '1px solid #ddd',
    borderRadius: 6,
    fontSize: '0.9rem',
    background: '#fff',
    transition: 'all 0.3s ease',
  },
  filterSelectDark: {
    background: '#2d2d2d',
    border: '1px solid #404040',
    color: '#ffffff',
  },
  searchInput: {
    padding: '8px 12px',
    border: '1px solid #ddd',
    borderRadius: 6,
    fontSize: '0.9rem',
    width: '250px',
    transition: 'all 0.3s ease',
  },
  searchInputDark: {
    background: '#2d2d2d',
    border: '1px solid #404040',
    color: '#ffffff',
  },
  actionButton: {
    background: '#007399',
    color: '#fff',
    border: 'none',
    borderRadius: 6,
    padding: '8px 16px',
    fontSize: '0.9rem',
    fontWeight: 500,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    transition: 'all 0.3s ease',
  },
  actionButtonDark: {
    background: '#005a7a',
  },
  actionButtonHover: {
    background: '#005a7a',
  },
  actionButtonDarkHover: {
    background: '#004a66',
  },
  tableContainer: {
    background: '#fff',
    border: '1px solid #e0e0e0',
    borderRadius: 12,
    overflow: 'hidden',
    transition: 'all 0.3s ease',
  },
  tableContainerDark: {
    background: '#2d2d2d',
    border: '1px solid #404040',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  tableHeader: {
    background: '#f8f9fa',
    transition: 'background 0.3s ease',
  },
  tableHeaderDark: {
    background: '#1a1a1a',
  },
  tableHeaderCell: {
    padding: '16px 12px',
    textAlign: 'left',
    fontWeight: 600,
    fontSize: '0.9rem',
    color: '#333',
    borderBottom: '1px solid #e0e0e0',
    transition: 'all 0.3s ease',
  },
  tableHeaderCellDark: {
    color: '#ffffff',
    borderBottom: '1px solid #404040',
  },
  tableRow: {
    borderBottom: '1px solid #f0f0f0',
    transition: 'background 0.3s ease',
  },
  tableRowDark: {
    borderBottom: '1px solid #404040',
  },
  tableRowHover: {
    background: '#f8f9fa',
  },
  tableRowHoverDark: {
    background: '#1a1a1a',
  },
  tableCell: {
    padding: '16px 12px',
    fontSize: '0.9rem',
    color: '#333',
    transition: 'color 0.3s ease',
  },
  tableCellDark: {
    color: '#e0e0e0',
  },
  statusBadge: {
    padding: '4px 8px',
    borderRadius: 12,
    fontSize: '0.8rem',
    fontWeight: 500,
    textAlign: 'center',
    display: 'inline-block',
  },
  statusPago: {
    background: '#d4edda',
    color: '#155724',
  },
  statusPendente: {
    background: '#fff3cd',
    color: '#856404',
  },
  statusVencido: {
    background: '#f8d7da',
    color: '#721c24',
  },
  statusCancelado: {
    background: '#e2e3e5',
    color: '#383d41',
  },
  actionButtons: {
    display: 'flex',
    gap: 8,
  },
  iconButton: {
    background: 'transparent',
    border: 'none',
    padding: '6px',
    borderRadius: 4,
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconButtonView: {
    color: '#007399',
  },
  iconButtonEdit: {
    color: '#ffc107',
  },
  iconButtonDelete: {
    color: '#dc3545',
  },
  pagination: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 24,
    padding: '16px 0',
  },
  paginationInfo: {
    fontSize: '0.9rem',
    color: '#666',
    transition: 'color 0.3s ease',
  },
  paginationInfoDark: {
    color: '#b0b0b0',
  },
  paginationButtons: {
    display: 'flex',
    gap: 8,
  },
  paginationButton: {
    padding: '8px 12px',
    border: '1px solid #ddd',
    background: '#fff',
    borderRadius: 6,
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  paginationButtonDark: {
    background: '#2d2d2d',
    border: '1px solid #404040',
    color: '#ffffff',
  },
  paginationButtonActive: {
    background: '#007399',
    color: '#fff',
    border: '1px solid #007399',
  },
  paginationButtonActiveDark: {
    background: '#005a7a',
    border: '1px solid #005a7a',
  },
};

const mockPagamentos = [
  {
    id: 'PAG001',
    cliente: 'Dr. Carlos Silva',
    valor: 299.90,
    dataVencimento: '2024-02-15',
    dataPagamento: '2024-02-10',
    status: 'Pago',
    metodo: 'Cartão de Crédito',
    plano: 'Plano Premium'
  },
  {
    id: 'PAG002',
    cliente: 'Dra. Ana Costa',
    valor: 199.90,
    dataVencimento: '2024-02-20',
    dataPagamento: null,
    status: 'Pendente',
    metodo: 'PIX',
    plano: 'Plano Básico'
  },
  {
    id: 'PAG003',
    cliente: 'Dr. Roberto Santos',
    valor: 399.90,
    dataVencimento: '2024-01-30',
    dataPagamento: null,
    status: 'Vencido',
    metodo: 'Boleto',
    plano: 'Plano Enterprise'
  },
  {
    id: 'PAG004',
    cliente: 'Dra. Maria Oliveira',
    valor: 299.90,
    dataVencimento: '2024-02-25',
    dataPagamento: '2024-02-18',
    status: 'Pago',
    metodo: 'Cartão de Crédito',
    plano: 'Plano Premium'
  },
  {
    id: 'PAG005',
    cliente: 'Dr. João Pereira',
    valor: 199.90,
    dataVencimento: '2024-02-28',
    dataPagamento: null,
    status: 'Pendente',
    metodo: 'PIX',
    plano: 'Plano Básico'
  }
];

const Pagamentos = () => {
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const { isDarkMode } = useTheme();
  const [pagamentos, setPagamentos] = React.useState(mockPagamentos);
  const [filtroStatus, setFiltroStatus] = React.useState('todos');
  const [filtroPlano, setFiltroPlano] = React.useState('todos');
  const [busca, setBusca] = React.useState('');
  const [paginaAtual, setPaginaAtual] = React.useState(1);
  const itensPorPagina = 10;
  
  const handleLogout = () => {
    navigate('/login');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pago':
        return styles.statusPago;
      case 'Pendente':
        return styles.statusPendente;
      case 'Vencido':
        return styles.statusVencido;
      case 'Cancelado':
        return styles.statusCancelado;
      default:
        return {};
    }
  };

  const filtrarPagamentos = () => {
    let filtrados = mockPagamentos;

    if (filtroStatus !== 'todos') {
      filtrados = filtrados.filter(p => p.status === filtroStatus);
    }

    if (filtroPlano !== 'todos') {
      filtrados = filtrados.filter(p => p.plano === filtroPlano);
    }

    if (busca) {
      filtrados = filtrados.filter(p => 
        p.cliente.toLowerCase().includes(busca.toLowerCase()) ||
        p.id.toLowerCase().includes(busca.toLowerCase())
      );
    }

    return filtrados;
  };

  const pagamentosFiltrados = filtrarPagamentos();
  const totalPaginas = Math.ceil(pagamentosFiltrados.length / itensPorPagina);
  const inicio = (paginaAtual - 1) * itensPorPagina;
  const fim = inicio + itensPorPagina;
  const pagamentosPaginados = pagamentosFiltrados.slice(inicio, fim);

  const estatisticas = {
    total: mockPagamentos.length,
    pago: mockPagamentos.filter(p => p.status === 'Pago').length,
    pendente: mockPagamentos.filter(p => p.status === 'Pendente').length,
    vencido: mockPagamentos.filter(p => p.status === 'Vencido').length,
    receita: mockPagamentos.filter(p => p.status === 'Pago').reduce((sum, p) => sum + p.valor, 0)
  };

  const styles = {
    pagamentosContainer: {
      ...baseStyles.pagamentosContainer,
      ...(isDarkMode && baseStyles.pagamentosContainerDark),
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
    statsGrid: {
      ...baseStyles.statsGrid,
      flexDirection: isMobile ? 'column' : 'row',
      gap: isMobile ? 12 : 20,
      marginBottom: isMobile ? 20 : 32,
    },
    statCard: {
      ...baseStyles.statCard,
      ...(isDarkMode && baseStyles.statCardDark),
      padding: isMobile ? '16px' : '24px',
      flex: isMobile ? 'none' : 1,
      minWidth: isMobile ? 'auto' : '200px',
    },
    statValue: {
      ...baseStyles.statValue,
      ...(isDarkMode && baseStyles.statValueDark),
      fontSize: isMobile ? '1.5rem' : '2rem',
      marginBottom: isMobile ? 6 : 8,
    },
    statLabel: {
      ...baseStyles.statLabel,
      ...(isDarkMode && baseStyles.statLabelDark),
      fontSize: isMobile ? '0.8rem' : '0.9rem',
    },
    filtersRow: {
      ...baseStyles.filtersRow,
      flexDirection: isMobile ? 'column' : 'row',
      gap: isMobile ? 12 : 16,
      marginBottom: isMobile ? 16 : 24,
    },
    filterGroup: {
      ...baseStyles.filterGroup,
      minWidth: isMobile ? '100%' : '150px',
    },
    filterLabel: {
      ...baseStyles.filterLabel,
      ...(isDarkMode && baseStyles.filterLabelDark),
      fontSize: isMobile ? '0.8rem' : '0.9rem',
    },
    filterSelect: {
      ...baseStyles.filterSelect,
      ...(isDarkMode && baseStyles.filterSelectDark),
      padding: isMobile ? '6px 10px' : '8px 12px',
      fontSize: isMobile ? '0.8rem' : '0.9rem',
    },
    searchInput: {
      ...baseStyles.searchInput,
      ...(isDarkMode && baseStyles.searchInputDark),
      width: isMobile ? '100%' : '250px',
      padding: isMobile ? '6px 10px' : '8px 12px',
      fontSize: isMobile ? '0.8rem' : '0.9rem',
    },
    actionButton: {
      ...baseStyles.actionButton,
      ...(isDarkMode && baseStyles.actionButtonDark),
      padding: isMobile ? '6px 12px' : '8px 16px',
      fontSize: isMobile ? '0.8rem' : '0.9rem',
    },
    tableContainer: {
      ...baseStyles.tableContainer,
      ...(isDarkMode && baseStyles.tableContainerDark),
      overflow: isMobile ? 'auto' : 'hidden',
    },
    table: {
      ...baseStyles.table,
      minWidth: isMobile ? '800px' : '100%',
    },
    tableHeader: {
      ...baseStyles.tableHeader,
      ...(isDarkMode && baseStyles.tableHeaderDark),
    },
    tableHeaderCell: {
      ...baseStyles.tableHeaderCell,
      ...(isDarkMode && baseStyles.tableHeaderCellDark),
      padding: isMobile ? '12px 8px' : '16px 12px',
      fontSize: isMobile ? '0.8rem' : '0.9rem',
    },
    tableRow: {
      ...baseStyles.tableRow,
      ...(isDarkMode && baseStyles.tableRowDark),
    },
    tableCell: {
      ...baseStyles.tableCell,
      ...(isDarkMode && baseStyles.tableCellDark),
      padding: isMobile ? '12px 8px' : '16px 12px',
      fontSize: isMobile ? '0.8rem' : '0.9rem',
    },
    pagination: {
      ...baseStyles.pagination,
      flexDirection: isMobile ? 'column' : 'row',
      gap: isMobile ? 16 : 0,
      marginTop: isMobile ? 16 : 24,
    },
    paginationInfo: {
      ...baseStyles.paginationInfo,
      ...(isDarkMode && baseStyles.paginationInfoDark),
      fontSize: isMobile ? '0.8rem' : '0.9rem',
      textAlign: isMobile ? 'center' : 'left',
    },
    paginationButtons: {
      ...baseStyles.paginationButtons,
      justifyContent: isMobile ? 'center' : 'flex-end',
    },
    paginationButton: {
      ...baseStyles.paginationButton,
      ...(isDarkMode && baseStyles.paginationButtonDark),
      padding: isMobile ? '6px 10px' : '8px 12px',
      fontSize: isMobile ? '0.8rem' : '0.9rem',
    },
  };

  return (
    <div style={styles.pagamentosContainer}>
      <Menu onLogout={handleLogout} />
      <main style={styles.mainContent}>
        <header style={styles.topBar}>
          <h1 style={styles.topBarTitle}>Pagamentos</h1>
          <div style={styles.avatar}>
            <FaUserCircle size={isMobile ? 26 : 32} />
          </div>
        </header>
        
        <div style={styles.divider} />
        
        {/* Estatísticas */}
        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <div style={styles.statValue}>{estatisticas.total}</div>
            <div style={styles.statLabel}>Total de Pagamentos</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statValue}>{estatisticas.pago}</div>
            <div style={styles.statLabel}>Pagamentos Realizados</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statValue}>{estatisticas.pendente}</div>
            <div style={styles.statLabel}>Pagamentos Pendentes</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statValue}>R$ {estatisticas.receita.toFixed(2)}</div>
            <div style={styles.statLabel}>Receita Total</div>
          </div>
        </div>

        {/* Filtros */}
        <div style={styles.filtersRow}>
          <div style={styles.filterGroup}>
            <label style={styles.filterLabel}>Status</label>
            <select 
              style={styles.filterSelect}
              value={filtroStatus}
              onChange={(e) => setFiltroStatus(e.target.value)}
            >
              <option value="todos">Todos</option>
              <option value="Pago">Pago</option>
              <option value="Pendente">Pendente</option>
              <option value="Vencido">Vencido</option>
              <option value="Cancelado">Cancelado</option>
            </select>
          </div>
          
          <div style={styles.filterGroup}>
            <label style={styles.filterLabel}>Plano</label>
            <select 
              style={styles.filterSelect}
              value={filtroPlano}
              onChange={(e) => setFiltroPlano(e.target.value)}
            >
              <option value="todos">Todos</option>
              <option value="Plano Básico">Plano Básico</option>
              <option value="Plano Premium">Plano Premium</option>
              <option value="Plano Enterprise">Plano Enterprise</option>
            </select>
          </div>
          
          <div style={styles.filterGroup}>
            <label style={styles.filterLabel}>Buscar</label>
            <input
              type="text"
              placeholder="Cliente ou ID..."
              style={styles.searchInput}
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
            />
          </div>
          
          <button style={styles.actionButton}>
            <FaPlus size={14} />
            Novo Pagamento
          </button>
        </div>

        {/* Tabela de Pagamentos */}
        <div style={styles.tableContainer}>
          <table style={styles.table}>
            <thead style={styles.tableHeader}>
              <tr>
                <th style={styles.tableHeaderCell}>ID</th>
                <th style={styles.tableHeaderCell}>Cliente</th>
                <th style={styles.tableHeaderCell}>Valor</th>
                <th style={styles.tableHeaderCell}>Vencimento</th>
                <th style={styles.tableHeaderCell}>Status</th>
                <th style={styles.tableHeaderCell}>Método</th>
                <th style={styles.tableHeaderCell}>Plano</th>
                <th style={styles.tableHeaderCell}>Ações</th>
              </tr>
            </thead>
            <tbody>
              {pagamentosPaginados.map((pagamento) => (
                <tr key={pagamento.id} style={styles.tableRow}>
                  <td style={styles.tableCell}>{pagamento.id}</td>
                  <td style={styles.tableCell}>{pagamento.cliente}</td>
                  <td style={styles.tableCell}>R$ {pagamento.valor.toFixed(2)}</td>
                  <td style={styles.tableCell}>{pagamento.dataVencimento}</td>
                  <td style={styles.tableCell}>
                    <span style={getStatusColor(pagamento.status)}>
                      {pagamento.status}
                    </span>
                  </td>
                  <td style={styles.tableCell}>{pagamento.metodo}</td>
                  <td style={styles.tableCell}>{pagamento.plano}</td>
                  <td style={styles.tableCell}>
                    <div style={styles.actionButtons}>
                      <button style={{...styles.iconButton, ...styles.iconButtonView}} title="Visualizar">
                        <FaEye size={14} />
                      </button>
                      <button style={{...styles.iconButton, ...styles.iconButtonEdit}} title="Editar">
                        <FaEdit size={14} />
                      </button>
                      <button style={{...styles.iconButton, ...styles.iconButtonDelete}} title="Excluir">
                        <FaTrash size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Paginação */}
        <div style={styles.pagination}>
          <div style={styles.paginationInfo}>
            Mostrando {inicio + 1} a {Math.min(fim, pagamentosFiltrados.length)} de {pagamentosFiltrados.length} pagamentos
          </div>
          <div style={styles.paginationButtons}>
            <button
              style={styles.paginationButton}
              onClick={() => setPaginaAtual(paginaAtual - 1)}
              disabled={paginaAtual === 1}
            >
              Anterior
            </button>
            {Array.from({ length: totalPaginas }, (_, i) => i + 1).map((pagina) => (
              <button
                key={pagina}
                style={{
                  ...styles.paginationButton,
                  ...(pagina === paginaAtual && styles.paginationButtonActive),
                  ...(pagina === paginaAtual && isDarkMode && styles.paginationButtonActiveDark),
                }}
                onClick={() => setPaginaAtual(pagina)}
              >
                {pagina}
              </button>
            ))}
            <button
              style={styles.paginationButton}
              onClick={() => setPaginaAtual(paginaAtual + 1)}
              disabled={paginaAtual === totalPaginas}
            >
              Próxima
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Pagamentos;
