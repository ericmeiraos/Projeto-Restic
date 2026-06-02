# ScannerOral Frontend

## 📋 Visão Geral

O **ScannerOral Frontend** é uma aplicação web React moderna que oferece uma interface intuitiva para análise de imagens odontológicas utilizando inteligência artificial. A plataforma permite que profissionais da área odontológica façam upload de imagens e recebam análises detalhadas sobre possíveis problemas bucais.

## ✨ Funcionalidades Principais

### 🔐 Sistema de Autenticação
- **Login e Cadastro**: Sistema completo de autenticação com JWT
- **Recuperação de Senha**: Fluxo completo para redefinição de senhas
- **Gerenciamento de API Keys**: Criação e gerenciamento de chaves de acesso para análises

### 🖼️ Análise de Imagens
- **Upload de Imagens**: Suporte para JPG, PNG e JPEG
- **Drag & Drop**: Interface intuitiva para arrastar e soltar imagens
- **Análise com IA**: Múltiplos modelos de IA para detecção de problemas bucais
- **Resultados Detalhados**: Relatórios completos com confiança e interpretação

### 📊 Dashboard e Analytics
- **Visão Geral**: Estatísticas gerais de análises e usuários
- **Análise de Doenças**: Gráficos e métricas sobre doenças detectadas
- **Correlação Idade-Doença**: Análise estatística de correlações
- **Relatórios de Usuários**: Atividade e performance dos usuários

### 🎨 Interface Moderna
- **Design Responsivo**: Funciona perfeitamente em desktop e mobile
- **Tema Escuro/Claro**: Suporte a modo escuro e claro
- **Componentes Reutilizáveis**: Arquitetura modular e escalável
- **Animações Suaves**: Transições e feedback visual aprimorados

## 🛠️ Tecnologias Utilizadas

### Frontend
- **React 19.1.0** - Biblioteca principal para interface
- **React Router DOM 6.30.0** - Roteamento de páginas
- **Styled Components 6.1.18** - Estilização CSS-in-JS
- **Axios 1.5.1** - Cliente HTTP para APIs
- **Recharts 3.1.0** - Biblioteca de gráficos
- **React Icons 5.5.0** - Ícones da interface

### Desenvolvimento
- **Create React App** - Ferramenta de build
- **ESLint** - Linting de código
- **Jest** - Framework de testes
- **Web Vitals** - Métricas de performance

## 📁 Estrutura do Projeto

```
scanner-oral-front/
├── public/                     # Arquivos estáticos
│   ├── image.png              # Logo da aplicação
│   ├── dentist.png            # Imagem do header
│   └── index.html             # Template HTML principal
├── src/
│   ├── components/            # Componentes reutilizáveis
│   │   ├── GlobalStyle.js    # Estilos globais
│   │   ├── Menu.js           # Menu de navegação
│   │   ├── Modal.js          # Modal genérico
│   │   └── ModalResult.js    # Modal de resultados
│   ├── config/               # Configurações
│   │   └── api.config.js     # Configuração da API
│   ├── contexts/             # Contextos React
│   │   └── ThemeContext.js   # Contexto de tema
│   ├── pages/                # Páginas da aplicação
│   │   ├── LandingPage.js    # Página inicial
│   │   ├── Home.js           # Dashboard principal
│   │   ├── Login.js          # Página de login
│   │   ├── CriarConta.js     # Página de cadastro
│   │   ├── Analises.js       # Dashboard de análises
│   │   ├── TesteModelos.js   # Página de teste de modelos
│   │   └── ...               # Outras páginas
│   ├── services/             # Serviços de API
│   │   └── api.js            # Cliente HTTP e funções de API
│   ├── assets/               # Recursos estáticos
│   ├── App.js                # Componente principal
│   └── index.js              # Ponto de entrada
├── package.json              # Dependências e scripts
└── README.md                 # Este arquivo
```

## 🚀 Como Executar

### Pré-requisitos
- Node.js (versão 16 ou superior)
- npm ou yarn
- Backend ScannerOral rodando

### Instalação

1. **Clone o repositório**
   ```bash
   git clone <url-do-repositorio>
   cd scanner-oral-front
   ```

2. **Instale as dependências**
   ```bash
   npm install
   # ou
   yarn install
   ```

3. **Configure a API**
   - Verifique se o arquivo `src/config/api.config.js` está apontando para o backend correto
   - Por padrão, está configurado para `http://38.242.202.155:8000`

4. **Execute a aplicação**
   ```bash
   npm start
   # ou
   yarn start
   ```

5. **Acesse a aplicação**
   - Abra seu navegador em `http://localhost:3001`

### Scripts Disponíveis

```bash
# Desenvolvimento
npm start          # Inicia o servidor de desenvolvimento

# Build
npm run build      # Cria build de produção

# Testes
npm test           # Executa os testes

# Linting
npm run eject      # Ejecta do Create React App (não recomendado)
```

## 🔧 Configuração

### Variáveis de Ambiente
Crie um arquivo `.env` na raiz do projeto com as seguintes variáveis:

```env
REACT_APP_API_BASE_URL=http://38.242.202.155:8000
REACT_APP_ENVIRONMENT=development
```

### Configuração da API
O arquivo `src/config/api.config.js` contém todas as configurações da API:

```javascript
const API_CONFIG = {
  BASE_URL: 'http://38.242.202.155:8000',
  ENDPOINTS: {
    LOGIN: '/platform/auth/login',
    REGISTER: '/platform/auth/register',
    ANALYZE: '/analysis/',
    // ... outros endpoints
  }
};
```

## 📱 Funcionalidades Detalhadas

### 1. Landing Page
- Apresentação da plataforma
- Navegação para login/cadastro
- Design responsivo e moderno

### 2. Sistema de Autenticação
- **Login**: Autenticação com email/senha
- **Cadastro**: Criação de nova conta
- **Recuperação**: Reset de senha via email
- **JWT**: Tokens seguros para autenticação

### 3. Dashboard Principal
- **Gerenciamento de API Keys**: Criação e visualização de chaves
- **Informações Úteis**: Guias e tutoriais
- **Navegação**: Acesso a todas as funcionalidades

### 4. Teste de Modelos
- **Upload de Imagens**: Interface drag & drop
- **Seleção de API Key**: Escolha da chave para análise
- **Análise com IA**: Processamento com múltiplos modelos
- **Resultados Detalhados**: Relatórios completos com confiança

### 5. Dashboard de Análises
- **Visão Geral**: Estatísticas gerais
- **Análise de Doenças**: Gráficos de doenças detectadas
- **Correlação Idade-Doença**: Análises estatísticas
- **Relatórios de Usuários**: Atividade dos usuários

## 🎨 Design System

### Cores Principais
- **Primária**: #007399 (Azul)
- **Secundária**: #0a0099 (Azul escuro)
- **Sucesso**: #43a047 (Verde)
- **Erro**: #f44336 (Vermelho)
- **Aviso**: #ff9800 (Laranja)

### Tipografia
- **Fonte Principal**: System fonts (Arial, Helvetica, sans-serif)
- **Tamanhos**: 0.8rem a 2.5rem
- **Pesos**: 400, 500, 600, 700

### Componentes
- **Botões**: Estilos consistentes com estados hover/disabled
- **Modais**: Overlay com animações suaves
- **Cards**: Layout em grid responsivo
- **Formulários**: Validação em tempo real

## 🔒 Segurança

### Autenticação
- **JWT Tokens**: Autenticação segura
- **Interceptors**: Adição automática de tokens
- **Validação**: Verificação de expiração de tokens

### API Keys
- **Geração Segura**: Chaves únicas e seguras
- **Expiração**: Controle de validade
- **Validação**: Verificação antes do uso

## 📊 Performance

### Otimizações
- **Lazy Loading**: Carregamento sob demanda
- **Memoização**: React.memo para componentes
- **Bundle Splitting**: Divisão do código
- **Imagens Otimizadas**: Compressão e formatos adequados

### Métricas
- **Web Vitals**: Core Web Vitals implementados
- **Lighthouse**: Score otimizado
- **Bundle Size**: Tamanho otimizado do bundle

## 🧪 Testes

### Estrutura de Testes
```bash
src/
├── __tests__/           # Testes unitários
├── components/          # Testes de componentes
└── services/           # Testes de serviços
```

### Executar Testes
```bash
npm test                # Executa todos os testes
npm test -- --coverage # Executa com cobertura
```

## 🚀 Deploy

### Build de Produção
```bash
npm run build
```

### Deploy no Netlify/Vercel
1. Conecte o repositório
2. Configure as variáveis de ambiente
3. Configure o build command: `npm run build`
4. Configure o publish directory: `build`

### Deploy Manual
1. Execute `npm run build`
2. Faça upload da pasta `build` para seu servidor
3. Configure o servidor para servir arquivos estáticos

## 🤝 Contribuição

### Como Contribuir
1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

### Padrões de Código
- **ESLint**: Configuração padrão do Create React App
- **Prettier**: Formatação automática
- **Conventional Commits**: Padrão de commits
- **Componentes Funcionais**: Uso de hooks

## 📝 Changelog

### v0.1.0 (Atual)
- ✅ Sistema de autenticação completo
- ✅ Upload e análise de imagens
- ✅ Dashboard de análises
- ✅ Gerenciamento de API Keys
- ✅ Interface responsiva
- ✅ Tema escuro/claro

## 🐛 Problemas Conhecidos

- [ ] Alguns gráficos podem não carregar em navegadores antigos
- [ ] Upload de imagens muito grandes pode ser lento
- [ ] Validação de formulários pode ser melhorada

## 📞 Suporte

### Contato
- **Email**: suporte@scanneroral.com
- **Instagram**: [@scanneroral](https://www.instagram.com/scanneroral)
- **Issues**: Use o sistema de issues do GitHub

### Documentação
- **API**: Consulte a documentação da API no backend
- **Componentes**: Documentação dos componentes no código
- **Guia de Uso**: Disponível na aplicação

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 🙏 Agradecimentos

- Equipe de desenvolvimento ScannerOral
- Comunidade React
- Contribuidores do projeto
- Profissionais odontológicos que testaram a plataforma

---

**ScannerOral Frontend** - Transformando diagnósticos odontológicos com inteligência artificial 🦷✨
