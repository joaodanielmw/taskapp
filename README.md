# TaskApp

Aplicativo de lista de tarefas construído com React Native, Expo e TypeScript.

## Funcionalidades

- Adicionar novas tarefas via campo de texto
- Marcar tarefas como concluídas (texto riscado + badge "concluída" + cor verde)
- Remover tarefas individualmente
- Separação visual entre tarefas pendentes e concluídas
- Contador de total, concluídas e pendentes no cabeçalho
- Tela de estado vazio quando não há tarefas

## Pré-requisitos

- [Node.js](https://nodejs.org/) 18 ou superior
- [npm](https://www.npmjs.com/)
- [Expo Go](https://expo.dev/go) no celular

## Instalação

```bash
# Entre na pasta do projeto
cd taskapp

# Instale as dependências
npm install

# Instale o suporte ao navegador
npx expo install react-native-web react-dom @expo/metro-runtime
```

## Execução

```bash
# Inicia o servidor de desenvolvimento
npx expo start
```

## Estrutura do projeto

```
taskapp/
├── App.tsx                     # Componente raiz
├── types/
│   └── Task.ts                 # Interface Task
├── hooks/
│   └── useTasks.ts             # Estado e lógica das tarefas
├── components/
│   ├── Header.tsx              # Cabeçalho com contadores
│   ├── TaskInput.tsx           # Campo para adicionar tarefas
│   ├── TaskList.tsx            # Lista com seções pendente/concluída
│   ├── TaskItem.tsx            # Item individual de tarefa
│   └── EmptyState.tsx          # Tela quando não há tarefas
├── tsconfig.json
├── babel.config.js
├── app.json
└── package.json
```
