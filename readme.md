<div align="center">
  <img src="./docs/champions.PNG" alt="Logo" height="200">
</div>

<h1 align="center"><strong> API Champions League 🏆 </strong></h1>


API RESTful simples para gerenciar dados de clubes e jogadores de futebol. Este projeto foi desenvolvido para fornecer uma base sólida para aplicações que necessitam de um CRUD (Create, Read, Update, Delete) funcional, utilizando uma  arquitetura em camadas (N-Layers) com TypeScript e Node.js.

### ✅ Funcionalidades Atuais

- Gerenciamento de Clubes: Crie, liste, busque, atualize e delete clubes.
- Gerenciamento de Jogadores: Crie, liste, busque, atualize e delete jogadores.
- Persistência de Dados: Os dados são armazenados em arquivos JSON, simulando um banco de dados simples.
- Arquitetura em Camadas: Código organizado em Controllers, Services e Repositories para maior manutenibilidade.



### 🛠️ Tecnologias Utilizadas
- **Node.js** - Ambiente de execução JavaScript.
- **Express.js** - Framework para construção da API.
- **TypeScript** - Superset do JavaScript que adiciona tipagem estática.
- **Cors** - Middleware para habilitar o Cross-Origin Resource Sharing.



### ⚽ Rotas de Clubes (`/api/clubs`)

| Método | Endpoint      | Descrição                  | Exemplo de Body (para POST/PATCH)             |
| :----- | :------------ | :------------------------- | :-------------------------------------------- |
| `POST` | `/clubs`      | Cria um novo clube.        | `{"name": "Liverpool", "country": "England"}` |
| `GET`  | `/clubs`      | Lista todos os clubes.     | -                                             |
| `GET`  | `/clubs/{id}` | Busca um clube por ID.     | -                                             |
| `PATCH`| `/clubs/{id}` | Atualiza um clube por ID.  | `{"name": "Milan"}`                           |
| `DELETE`| `/clubs/{id}` | Deleta um clube por ID.   | -                                             |




### 👤 Rotas de Jogadores (`/api/players`)

| Método | Endpoint      | Descrição                    | Exemplo de Body (para POST/PATCH)                 |
| :----- | :------------ | :--------------------------- | :------------------------------------------------ |
| `POST` | `/players`    | Cria um novo jogador.        | `{"name": "Erling Haaland", "club": "Man City"}`  |
| `GET`  | `/players`    | Lista todos os jogadores.    | -                                                 |
| `GET`  | `/players/{id}`| Busca um jogador por ID.     | -                                                |
| `PATCH`| `/players/{id}`| Atualiza um jogador por ID.  | `{ "club": "Real Madrid" }`                      |
| `DELETE`| `/players/{id}`| Deleta um jogador por ID.    | -                                               |





## 📂 Estrutura do projeto

```
PROJETO-CHAMPIONS/
├── Docs/
│   ├── image
├── src/
│   ├── controllers/
|   ├── data
│   ├── models/
│   ├── repositories/
│   ├── services/
│   ├── utils/
│   ├── app.ts
│   └── server.ts
├── app.ts
├── routes
├── server.ts
├── .env
├── package.json
├── README.md
└── tsconfig.json
```






# 🧪 Exemplos de Requisições (Clubes)
Aqui estão exemplos de como testar a rota de clubes usando uma ferramenta como THUNDER CLIENT.



## 1. Criar um novo clube (POST /clubs)
- Resposta Esperada: Status 201 Created com o objeto do clube criado
<div align="center">
  <img src="./docs/201_created.PNG" alt="c" height="300">
</div>
---




## 2. Listar todos os clubes (GET /clubs )
- Resposta Esperada: Status 200 OK com um array de todos os clubes
<div align="center">
  <img src="./docs/200_ok.PNG" alt="c" height="400">
</div>
---


## 3. Buscar um clube específico por ID (GET /clubs/:id)
- Resposta Esperada: Status 200 OK com o objeto do clube correspondente
<div align="center">
  <img src="./docs/200_ok_id.PNG" alt="c" height="300">
</div>
---


## 4. Buscar um clube que não existe (GET /clubs/:id)
- Resposta Esperada: Status 404 Not Found
<div align="center">
  <img src="./docs/404_NotFound.PNG" alt="c" height="200">
</div>
---


## 5. Atualizar um clube (PATCH /clubs/:id)
- Resposta Esperada: Status 200 OK com o objeto do clube atualizado
<div align="center">
  <img src="./docs/200_ok_Pacth.PNG" alt="c" height="250">
</div>
---


# 6. Deletar um clube (DELETE /clubs/:id)
- Resposta Esperada: Status 204 No Content sem corpo na resposta
<div align="center">
  <img src="./docs/Delete.PNG" alt="c" height="200">
</div>
---


# Testes para a API de Jogadores (/api/players)

- Você pode seguir exatamente a mesma lógica para a rota de jogadores.
- Listar Jogadores (GET /players):
- Buscar Jogador Inexistente (GET /players/99):
- Atualizar Jogador (PATCH /players/1):
- Deletar Jogador (DELETE /players/3):
- Execute esses testes na ordem sugerida para verificar o ciclo de vida completo de um recurso 
- (Criação, Leitura, Atualização e Deleção - CRUD). 

--

🧠 Feito com café ☕ por Naty



