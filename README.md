# 💰 financas-ts

Gerenciador de finanças pessoais pelo terminal, feito em **TypeScript** para praticar o sistema de tipos: _discriminated unions_, type guards, tipos utilitários e genéricos.

## ✨ Funcionalidades

- [x] Adicionar receitas e despesas
- [x] Listar todas as transações
- [x] Listar só despesas ou só receitas
- [x] Listar transações por período
- [x] Remover transação pelo id
- [x] Relatório de saldo (receitas menos despesas)
- [x] Relatório de total gasto por categoria
- [x] Exportar em CSV
- [x] Validação do arquivo de dados ao carregar
- [x] Testes do type guard com Vitest

## 📸 Screenshots

**Listagem de transações**
![Listagem](docs/screenshots/imagem_1.png)

**Relatórios: saldo e total por categoria**
![Relatórios](docs/screenshots/imagem_2.png)

**Filtro por período**
![Filtro por período](docs/screenshots/imagem_3.png)

**Exportação para CSV**
![CSV](docs/screenshots/imagem_4.png)

## 🛠️ Tecnologias

- TypeScript
- Node.js
- [tsx](https://github.com/privatenumber/tsx) para rodar o TypeScript direto
- [Vitest](https://vitest.dev/) para testes

## 🚀 Como rodar

Pré-requisito: Node.js 18 ou superior.

```bash
git clone https://github.com/JonnyMarcus/financas-ts.git
cd financas-ts
npm install
```

## 💻 Comandos

```bash
# adicionar uma despesa: add Despesa <valor> <data> <descricao> <categoria>
npx tsx src/index.ts add Despesa 45.90 2026-12-07 Mercado alimentacao

# adicionar uma receita: add Receita <valor> <data> <descricao> <fonte>
npx tsx src/index.ts add Receita 1500 2026-12-06 Salario trabalho

# listar todas as transações
npx tsx src/index.ts list

# listar só despesas
npx tsx src/index.ts list-despesas

# listar só receitas
npx tsx src/index.ts list-receitas

# listar transações entre duas datas (inclusive), formato AAAA-MM-DD
npx tsx src/index.ts list-periodo 2026-12-01 2026-12-31

# mostrar o saldo (receitas - despesas)
npx tsx src/index.ts report

# total gasto por categoria
npx tsx src/index.ts categorias

# remover uma transação pelo id
npx tsx src/index.ts remove 3

# exportar todas as transações para CSV (gera data/transacoes.csv)
npx tsx src/index.ts export-csv
```

Sem comando, o programa mostra a lista de comandos disponíveis.

Descrições com mais de uma palavra precisam de aspas: `add Despesa 45.90 2026-12-07 "Compras do mês" alimentacao`.

## 🧪 Testes

```bash
npm test
```

## 📁 Estrutura

```
financas-ts/
├── docs/
│   └── screenshots/      # imagens usadas no README
├── src/
│   ├── types.ts          # tipos e interfaces do domínio
│   ├── storage.ts        # leitura, validação e escrita do JSON
│   ├── transacoes.ts     # adicionar, remover e filtros
│   ├── relatorios.ts     # saldo e total por categoria
│   ├── exportar.ts       # exportação para CSV
│   ├── index.ts          # ponto de entrada da CLI
│   └── storage.test.ts   # testes do type guard
├── data/
│   ├── transacoes.json   # dados salvos (gerado automaticamente)
│   └── transacoes.csv    # exportação (gerada pelo export-csv)
├── LICENSE
├── tsconfig.json
└── package.json
```

## 🧠 TypeScript praticado

| Conceito                 | Onde aparece                                               |
| ------------------------ | ---------------------------------------------------------- |
| Interfaces com `extends` | `TransacaoBase`, `Receita` e `Despesa`                     |
| _Discriminated unions_   | `type Transacao = Despesa \| Receita`                      |
| Type guard               | `ehTransacao` valida dados vindos do arquivo               |
| Narrowing                | `switch` em `formatar`, `in` em `exportarCsv`              |
| Tipos utilitários        | `Omit` em `NovaTransacao`, `Record` em `totalPorCategoria` |
| Genéricos e `async`      | `carregar` e `salvar` com `Promise`                        |

## 📄 Licença

MIT. Veja o arquivo [LICENSE](LICENSE).
