# Projeto Pedidos Online - Gerencimento de Produtos

## 📋 Descrição

Sistema de gerenciamento de produtos com cadastro em banco de dados SQLite. Desenvolvido com React, TypeScript, Vite e Tailwind CSS no frontend, e Express + SQLite no backend.

## ✨ Features

- ✅ **Cadastro de Produtos**: Nome e preço
- ✅ **Listagem de Produtos**: Visualizar todos os produtos cadastrados
- ✅ **Deletar Produtos**: Remover produtos do banco de dados
- ✅ **Banco de Dados SQLite**: Persistência de dados
- ✅ **Interface Responsiva**: Design mobile-friendly com Tailwind CSS
- ✅ **Validações**: Validação de campos obrigatórios e formatos

## 🚀 Como Usar

### Pré-requisitos
- Node.js 18+ instalado
- npm ou yarn

### 1. Instalar Dependências
```bash
cd PedidoOnline
npm install
```

### 2. Iniciar o Backend (SQLite)
Em um terminal, execute:
```bash
npm run server
```
O servidor rodará em `http://localhost:3001`

### 3. Iniciar o Frontend (Vite)
Em outro terminal, execute:
```bash
npm run dev
```
A aplicação estará disponível em `http://localhost:5174`

### 4. Acessar a Página de Produtos
- Abra a aplicação no navegador
- Clique em **- Cadastro** no menu lateral
- Selecione **Produtos**
- Preencha o formulário com:
  - **Nome do Produto**: Ex: "Notebook"
  - **Preço (R$)**: Ex: "1500.00"
- Clique em **Cadastrar**

## 📁 Estrutura de Pastas

```
PedidoOnline/
├── server/
│   ├── server.js          # Servidor Express
│   ├── db.js              # Configuração SQLite
│   └── produtos.db        # Banco de dados (gerado automaticamente)
├── src/
│   ├── pages/
│   │   ├── Produtos.tsx   # Página de gerenciamento de produtos
│   │   └── Dashboard.tsx  # Dashboard
│   ├── App.tsx            # Componente principal
│   └── main.tsx           # Entry point
├── package.json           # Dependências do projeto
└── vite.config.ts         # Configuração Vite
```

## 🔌 API Endpoints

### GET /api/produtos
Obter todos os produtos
```bash
curl http://localhost:3001/api/produtos
```

### POST /api/produtos
Criar novo produto
```bash
curl -X POST http://localhost:3001/api/produtos \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Teclado",
    "preco": 150.00
  }'
```

### DELETE /api/produtos/:id
Deletar um produto
```bash
curl -X DELETE http://localhost:3001/api/produtos/1
```

## 🛠️ Tecnologias Utilizadas

### Frontend
- **React 19** - Framework UI
- **TypeScript** - Tipagem estática
- **Vite** - Build tool rápido
- **Tailwind CSS** - Utility-first CSS
- **Flowbite** - Componentes UI

### Backend
- **Express.js** - Framework Node.js
- **SQLite3** - Banco de dados
- **CORS** - Compartilhamento de recursos
- **Body-parser** - Parsing de requisições

## 📝 Exemplo de Uso

1. **Cadastrar Produto**:
   - Nome: "Mouse Gamer"
   - Preço: 89.90
   - Clique em "Cadastrar"

2. **Visualizar Produtos**:
   - Automaticamente atualiza a tabela abaixo do formulário
   - Mostra ID, Nome, Preço e Data de Criação

3. **Deletar Produto**:
   - Clique no botão "Deletar" na linha do produto
   - Confirme a exclusão na janela de diálogo

## ⚙️ Configuração Avançada

### Mudar porta do Backend
No arquivo `server/server.js`, altere a linha:
```javascript
const PORT = 3001;
```

### Mudar URL da API no Frontend
No arquivo `src/pages/Produtos.tsx`, altere:
```typescript
const API_URL = 'http://localhost:3001/api/produtos';
```

## 🐛 Troubleshooting

**Problema**: "Cannot connect to server"
- Certifique-se que o backend está rodando com `npm run server`
- Verifique se a porta 3001 está disponível

**Problema**: "CORS error"
- Verifique se o backend está configurado com CORS habilitado
- A configuração padrão já permite `http://localhost:5174`

**Problema**: Banco de dados vazio
- O arquivo `produtos.db` é criado automaticamente na primeira execução
- Se quiser resetar, simplesmente delete o arquivo `server/produtos.db`

## 📄 Licença

MIT License - Veja o arquivo LICENSE para detalhes

## 👥 Autor

Desenvolvido como parte do Concurso ProjetoPedidosOnline

---

**Status**: ✅ Em funcionamento
**Versão**: 1.0.0
**Data de Criação**: Março de 2026
