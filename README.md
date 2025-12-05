# Loja de Jogos - Angular 21

Sistema de gerenciamento de loja virtual de jogos com Angular 21, Material Design e json-server.

## Requisitos

- **Node.js**: 20.19.0 ou superior
- **npm**: 9.0.0 ou superior
- **TypeScript**: 5.9.2

## Instalacao

\`\`\`bash
# Entre na pasta
cd loja-jogos

# Limpe qualquer instalacao anterior
rm -r node_modules package-lock.json

# Instale as dependencias
npm install --legacy-peer-deps

# Instale json-server globalmente (opcional)
npm install -g json-server
\`\`\`

## Execucao

### Opção 1: Dois Terminais (Recomendado)

**Terminal 1 - Backend (json-server):**
\`\`\`bash
json-server --watch db.json --port 3000
\`\`\`

**Terminal 2 - Frontend (Angular):**
\`\`\`bash
npm start
\`\`\`

### Opção 2: Um Único Terminal

\`\`\`bash
npm run dev
\`\`\`

Acesse a aplicacao em: **http://localhost:4200**

## Funcionalidades

- ✅ CRUD completo (Create, Read, Update, Delete)
- ✅ Busca e filtro em tempo real
- ✅ Paginacao
- ✅ Ordenacao por coluna
- ✅ Dialogs Material
- ✅ Design responsivo
- ✅ Backend JSON simulado
- ✅ Validacao de formularios
- ✅ TypeScript 5.9 com modo strict

## Estrutura do Projeto

\`\`\`
loja-jogos/
├── src/
│   ├── app/
│   │   ├── components/    # Componentes standalone
│   │   ├── models/        # Interfaces TypeScript
│   │   ├── services/      # Servicos (GameService)
│   │   └── app.component.ts
│   ├── index.html
│   ├── main.ts
│   └── styles.scss
├── db.json               # Dados JSON (backend)
├── package.json
├── tsconfig.json
└── angular.json
\`\`\`

## Dependencias Principais

- **@angular/core**: ^21.0.0
- **@angular/material**: ^21.0.0
- **rxjs**: ^7.8.0
- **typescript**: 5.9.2

## Scripts Disponiveis

- `npm start` - Inicia o servidor de desenvolvimento
- `npm run build` - Cria build de producao
- `npm run server` - Inicia o json-server
- `npm run dev` - Inicia backend e frontend simultaneamente
- `npm test` - Executa testes

## Versoes Compativeis

- **Angular**: 21.0.x
- **Node.js**: 20.19.0 ou superior
- **TypeScript**: 5.9.2
- **npm**: 9.0.0 ou superior

## Licenca

MIT License - veja LICENSE para detalhes

## Autor

Gerado automaticamente - UFRN 2025
