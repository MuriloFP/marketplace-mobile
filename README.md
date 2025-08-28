# 📱 Marketplace Mobile

Aplicativo mobile do Marketplace desenvolvido com React Native e Expo, seguindo fielmente o design do Figma.

## 🎨 Design

O aplicativo foi desenvolvido seguindo o design do Figma disponível em:
[Figma - App de Marketplace](https://www.figma.com/community/file/1465783392558647927/app-de-marketplace)

## 🚀 Tecnologias

- **React Native** com **Expo**
- **TypeScript** para tipagem estática
- **Expo Router** para navegação
- **Expo Image Picker** para upload de imagens
- **React Native SVG** para gráficos vetoriais
- **AsyncStorage** para persistência de dados
- **Axios** para requisições HTTP

## 📦 Instalação

### Pré-requisitos

- Node.js (versão 18 ou superior)
- npm ou yarn
- Expo CLI (`npm install -g expo-cli`)
- Expo Go app no seu dispositivo móvel (opcional)

### Passos para instalação

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd marketplace-mobile
```

2. Instale as dependências:
```bash
npm install
# ou
yarn install
```

3. Configure as variáveis de ambiente:
```bash
# Crie um arquivo .env.local na raiz do projeto
cp .env.example .env.local

# Configure a URL da API
API_URL=http://localhost:3333
```

## 🏃‍♂️ Executando o projeto

### Modo desenvolvimento

```bash
# Inicia o servidor Expo
npm run start
# ou
yarn start
```

### Executar no emulador/simulador

```bash
# iOS (apenas macOS)
npm run ios

# Android
npm run android
```

### Executar no dispositivo físico

1. Instale o app Expo Go no seu dispositivo
2. Execute `npm run start`
3. Escaneie o QR Code com:
   - iOS: Camera app
   - Android: Expo Go app

## 📱 Funcionalidades

### Autenticação
- ✅ Tela de Splash com logo animado
- ✅ Login com email e senha
- ✅ Cadastro com upload de foto de perfil
- ✅ Persistência de sessão com AsyncStorage

### Produtos
- ✅ Listagem de produtos com grid 2x2
- ✅ Busca de produtos
- ✅ Filtros (preparado para implementação)
- ✅ Detalhes do produto com galeria de imagens
- ✅ Integração com WhatsApp para contato

### Perfil
- ✅ Visualização e edição de dados pessoais
- ✅ Upload de foto de perfil
- ✅ Alteração de senha
- ✅ Logout

## 🗂️ Estrutura do projeto

```
marketplace-mobile/
├── app/                    # Rotas e telas (Expo Router)
│   ├── (auth)/            # Telas de autenticação
│   │   ├── splash.tsx
│   │   ├── login.tsx
│   │   └── register.tsx
│   ├── (app)/             # Telas autenticadas
│   │   └── (tabs)/        # Navegação por tabs
│   │       ├── home.tsx
│   │       └── profile.tsx
│   └── product/
│       └── [id].tsx       # Detalhes do produto
├── assets/                # Imagens e recursos
│   ├── products/          # Imagens dos produtos
│   └── avatar.png         # Avatar padrão
├── src/
│   ├── config/
│   │   └── theme.ts       # Design system (cores, fontes, etc)
│   ├── contexts/
│   │   └── AuthContext.tsx # Contexto de autenticação
│   ├── services/
│   │   └── api.ts         # Configuração do Axios
│   └── types/             # Definições TypeScript
└── package.json
```

## 🎨 Design System

O aplicativo utiliza um design system completo extraído do Figma:

### Cores principais
- **Orange**: `#f24c0c` (principal)
- **Blue**: `#5ec5fd` (secundária)
- **Background**: `#fbf4f4`

### Tipografia
- **Fonte**: Plus Jakarta Sans
- **Tamanhos**: xs(12), sm(14), base(16), lg(18), xl(20), 2xl(24), 3xl(28)

## 📸 Screenshots

### Fluxo de Autenticação
- Splash Screen com logo
- Tela de Login
- Tela de Cadastro com upload de foto

### Fluxo Principal
- Home com listagem de produtos
- Detalhes do produto
- Perfil do usuário

## 🔗 Integração com API

O app se conecta com a API do Marketplace que deve estar rodando em:
- **Desenvolvimento**: http://localhost:3333
- **Produção**: Configurar no .env

### Endpoints utilizados

```
POST   /sessions           # Login
POST   /users              # Cadastro
GET    /products           # Listar produtos
GET    /products/:id       # Detalhes do produto
PUT    /users/:id          # Atualizar perfil
DELETE /sessions           # Logout
```

## 🚀 Build e Deploy

### Build para produção

```bash
# Build para iOS
eas build --platform ios

# Build para Android
eas build --platform android

# Build para ambas plataformas
eas build --platform all
```

### Publicação nas lojas

1. **Google Play Store**: Siga o guia do [Expo para Android](https://docs.expo.dev/submit/android/)
2. **Apple App Store**: Siga o guia do [Expo para iOS](https://docs.expo.dev/submit/ios/)

## 🐛 Troubleshooting

### Erro de conexão com API
- Verifique se a API está rodando
- Para dispositivo físico, use o IP da máquina ao invés de localhost
- Configure o .env.local com o endereço correto

### Imagens não carregando
- Verifique se os arquivos existem em `assets/products/`
- Limpe o cache: `expo start -c`

### Erro no Metro Bundler
```bash
# Limpe o cache e reinstale
rm -rf node_modules
npm install
expo start -c
```

## 📄 Licença

Este projeto está sob a licença MIT.

## 👥 Equipe

Desenvolvido como parte do desafio de Marketplace.

---

**Observações importantes:**
- O app usa dados mockados quando a API não está disponível
- As imagens dos produtos foram extraídas diretamente do Figma
- O avatar padrão "Brandon" é usado como exemplo