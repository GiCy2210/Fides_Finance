# Fides Finance — Monorepo

Sistema de gestão e controle financeiro pessoal — projeto de Desenvolvimento de Sistemas.

## Estrutura

```
fides-finance/
├── apps/
│   ├── backend/     -> API REST em Express (Node.js)
│   └── mobile/       -> App React Native (Expo + TypeScript)
├── packages/
│   └── shared/       -> Tipos/constantes compartilhados entre backend e mobile (futuro)
└── README.md
```

## Backlog → Módulos do backend

| ID | Item                                  | Módulo backend                    |
|----|----------------------------------------|------------------------------------|
| 01 | Login e Cadastro de Usuários           | `src/routes/auth.js`               |
| 02 | Dashboard Financeiro Principal         | `src/routes/dashboard.js`          |
| 03 | Lançamento de Receitas e Despesas      | `src/routes/transactions.js`       |
| 04 | Gestão de Categorias                   | `src/routes/categories.js`         |
| 05 | Extrato de Transações e Histórico      | `src/routes/transactions.js`       |
| 06 | Filtros de Busca e Período             | `src/routes/transactions.js`       |
| 07 | Gráficos e Relatórios Visuais          | `src/routes/reports.js`            |
| 08 | Definição de Metas Financeiras         | `src/routes/goals.js`              |
| 09 | Alternador de Tema (Claro/Escuro)      | 100% no mobile (não precisa de API)|
| 10 | Exportação de Dados em PDF / CSV       | `src/routes/reports.js`            |

## Rodando o backend

```bash
cd apps/backend
npm install
cp .env.example .env
npm run dev
```

API sobe em `http://localhost:5000`. Banco SQLite é criado automaticamente em `data/fides.sqlite`.

## Rodando os testes

```bash
cd apps/backend
npm test
```

## Rodando o mobile

```bash
cd apps/mobile
npm install
cp .env.example .env
npx expo start
```

Abra no Expo Go ou num emulador. O app já vem com login/cadastro, dashboard,
extrato com filtros, categorias, metas, relatórios e tema claro/escuro —
tudo conectado ao backend acima.
