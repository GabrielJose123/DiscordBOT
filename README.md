# Bot de Discord para servidores

Bot de Discord para cadastrar servidores Linux e consultá-los via SSH, sem sair do chat. Os servidores ficam salvos em um banco PostgreSQL, acessado por uma API REST própria.

> Projeto de estudo. Leia [Limitações](#limitações) antes de usar com servidores reais.

## Comandos

| Comando | O que faz |
| --- | --- |
| `/ssh cadastrar` | Salva um servidor (nome, host, usuário e senha) |
| `/ssh listarservers` | Lista os servidores cadastrados |
| `/ssh verificarespaco` | Mostra o uso de disco do servidor (`df -h`) |
| `/ssh rodarcomando` | Executa um comando no servidor e devolve a saída |
| `/ping` | Responde `pong` |
| `/git` | Mostra um embed de teste |

Os comandos `/ssh` só funcionam para administradores do servidor do Discord.

## Como funciona

```text
Discord → bot (discord.js) → API REST (Express) → PostgreSQL (TypeORM)
                 └→ servidor Linux (SSH, com node-ssh)
```

O bot busca os dados do servidor na API, abre a conexão SSH, executa o comando e responde no Discord.

## Como rodar

Requisitos: Node.js 18+, PostgreSQL local na porta 5432 e um bot criado no [Discord Developer Portal](https://discord.com/developers/applications), convidado para o seu servidor com os escopos `bot` e `applications.commands`.

1. Instale as dependências:

   ```bash
   npm ci
   ```

2. Crie um banco vazio no PostgreSQL. A tabela é criada automaticamente.

3. Crie um arquivo `.env` na raiz:

   ```env
   TOKEN=token_do_bot
   CLIENT_ID=id_da_aplicacao
   GUILD_ID=id_do_servidor_do_discord
   PORT=3000
   DB_USER=usuario_do_postgres
   DB_PASSWORD=senha_do_postgres
   DB_NAME=nome_do_banco
   ```

4. Inicie a API e o bot, cada um em um terminal:

   ```bash
   node src/api/server.js
   node src/index.js
   ```

Os comandos são registrados no Discord quando o bot inicia.

## Estrutura

```text
src/
  index.js          inicia o bot e distribui os comandos
  commands/         comandos do Discord
  deployCommands/   registro dos comandos na API do Discord
  ssh/              conexão SSH e execução de comandos
  api/              API REST, rotas e banco de dados
  utils/            respostas do bot, requisições HTTP e logs
```

## Limitações

- As senhas SSH são salvas sem criptografia.
- Administradores do Discord podem executar qualquer comando nos servidores cadastrados, sem lista de comandos permitidos.
- A API não tem autenticação e não deve ficar exposta na rede.

Próximos passos: autenticar por chave SSH e proteger a API.

## Tecnologias

Node.js · discord.js · Express · TypeORM · PostgreSQL · node-ssh
