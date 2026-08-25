# Fides Finance — Mobile (Expo + React Native + TypeScript)

## Rodando

```bash
cd apps/mobile
npm install
cp .env.example .env   # ajuste EXPO_PUBLIC_API_URL se necessário
npx expo start
```

Abra no app **Expo Go** (celular) ou num emulador. Se for testar em
dispositivo físico, troque `localhost` pelo IP da sua máquina na rede
local em `EXPO_PUBLIC_API_URL`, já que "localhost" no celular aponta
para o próprio celular, não pra sua máquina.

## Estrutura

```
src/
├── theme/        → paleta "Navy Refined", espaçamentos, temas claro/escuro
├── contexts/      → AuthContext (login/registro/token) e ThemeContext
├── components/    → AppButton, AppInput, AppCard, ScreenContainer, BottomTabBar
├── navigation/     → AuthNavigator (pré-login) e AppNavigator (pós-login)
├── screens/
│   ├── auth/       → Intro, Login, Register, ForgotPassword, NewPassword
│   └── app/         → Dashboard, Transactions, AddTransaction, Categories, Goals, Reports, Settings
├── services/        → chamadas HTTP para o backend (api.ts + um service por recurso)
└── types/           → tipos compartilhados (User, Category, Transaction, Goal...)
```

## Backlog → Telas

| ID | Item                          | Tela                                          |
|----|--------------------------------|-------------------------------------------------|
| 01 | Login e Cadastro               | `screens/auth/LoginScreen`, `RegisterScreen`     |
| 02 | Dashboard Financeiro            | `screens/app/DashboardScreen`                   |
| 03 | Lançamento de Receitas/Despesas | `screens/app/AddTransactionScreen`              |
| 04 | Gestão de Categorias            | `screens/app/CategoriesScreen`                  |
| 05/06 | Extrato + Filtros            | `screens/app/TransactionsScreen`                |
| 07 | Gráficos e Relatórios           | `screens/app/ReportsScreen`                     |
| 08 | Metas Financeiras               | `screens/app/GoalsScreen`                       |
| 09 | Tema Claro/Escuro                | `contexts/ThemeContext` + `SettingsScreen`     |
| 10 | Exportação PDF/CSV               | `services/reportService` (consome `/reports/export`) |

## Pendências conhecidas

- Recuperação de senha (`ForgotPasswordScreen`/`NewPasswordScreen`) ainda não
  tem endpoint no backend — os formulários existem, mas o envio é simulado.
  Adicione `POST /api/auth/forgot-password` no Express quando for implementar.
- `ReportsScreen` consome `by-category`; a exportação (item 10) hoje só
  gera CSV no backend — dá pra abrir o link com `Linking.openURL`.
