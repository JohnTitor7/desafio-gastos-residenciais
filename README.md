# Controle de Gastos Residenciais

Sistema de controle de gastos residenciais com cadastro de pessoas, cadastro de
transações (receitas/despesas) e consulta de totais por pessoa e geral.

- **Back-end:** .NET 8 / C# (ASP.NET Core Web API) + Entity Framework Core + SQLite
- **Front-end:** React + TypeScript (Vite)

Os dados são persistidos em um arquivo de banco SQLite (`gastos.db`), criado
automaticamente na primeira execução, então eles continuam disponíveis mesmo
depois de fechar a aplicação.

## Estrutura do projeto

```
desafio-gastos/
├── backend/GastosApi/     API .NET
└── frontend/               Aplicação React
```

## Regras de negócio implementadas

- Pessoa: criação, listagem e exclusão. Ao excluir uma pessoa, todas as suas
  transações são excluídas automaticamente (cascade, configurado no EF Core).
- Transação: criação e listagem (sem edição/exclusão, conforme especificado).
- Se a pessoa da transação for menor de 18 anos, apenas transações do tipo
  **Despesa** podem ser cadastradas para ela — validado tanto no back-end
  (retorna erro 400) quanto sinalizado no front-end.
- Consulta de totais: lista cada pessoa com total de receitas, total de
  despesas e saldo (receitas − despesas), além do total geral somando todas
  as pessoas.

## Como rodar o back-end

Pré-requisito: [.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0).

```bash
cd backend/GastosApi
dotnet restore
dotnet run
```

A API sobe em `http://localhost:5000`. O Swagger (documentação interativa,
útil para testar os endpoints sem o front-end) fica em
`http://localhost:5000/swagger`.

## Como rodar o front-end

Pré-requisito: [Node.js](https://nodejs.org/) 18+.

```bash
cd frontend
npm install
npm run dev
```

A aplicação sobe em `http://localhost:5173` e já está configurada para
conversar com o back-end em `http://localhost:5000`. Rode o back-end primeiro.

## Endpoints da API

| Método | Rota                 | Descrição                              |
|--------|-----------------------|-----------------------------------------|
| GET    | `/api/pessoas`         | Lista todas as pessoas                  |
| POST   | `/api/pessoas`         | Cadastra uma pessoa (`nome`, `idade`)   |
| DELETE | `/api/pessoas/{id}`    | Exclui uma pessoa (e suas transações)   |
| GET    | `/api/transacoes`      | Lista todas as transações               |
| POST   | `/api/transacoes`      | Cadastra uma transação                  |
| GET    | `/api/totais`          | Totais por pessoa e totais gerais       |

## Publicando no GitHub (para a entrega)

O desafio pede o link de um repositório git público. Passo a passo:

1. Crie um repositório novo e público no GitHub (sem README/gitignore, para
   não conflitar com os arquivos deste projeto).
2. Na pasta `desafio-gastos` (raiz deste projeto), rode:

   ```bash
   git init
   git add .
   git commit -m "Desafio técnico: sistema de controle de gastos residenciais"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/NOME-DO-REPOSITORIO.git
   git push -u origin main
   ```

3. Confirme no GitHub que o repositório está **público** e que os arquivos
   apareceram corretamente.
4. Envie o link do repositório no formulário do processo seletivo.

O `.gitignore` de cada projeto já exclui `bin/`, `obj/`, `node_modules/` e o
arquivo do banco de dados (`*.db`), então o repositório fica limpo, contendo
apenas código-fonte.
