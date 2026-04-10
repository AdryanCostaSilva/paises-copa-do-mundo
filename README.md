#  Países da Copa 2026

Sistema web para gerenciamento dos países participantes da Copa do Mundo 2026.  
Desenvolvido por **Adryan Costa Silva**.

---

##  Tecnologias Utilizadas

- **Frontend:** React + Vite
- **Backend:** Node.js + Express
- **Banco de Dados:** MySQL

---

##  Estrutura do Projeto

```
projeto/
    frontend/
        src/
            components/     # Componentes reutilizáveis (Header, Modal, Cards)
            pages/          # Telas principais (Listagem, Gerência, Detalhes)
            styles/         # Arquivos CSS
        package.json
 
    backend/
        controllers/
            paisesController.js
        routes/
            paises.js
        validators/
            paisValidator.js
        db.js
        index.js
        package.json
    
    database/
        paises_copa.sql     # Arquivo de importação do banco de dados
       
```

---

##  Pré-requisitos

Certifique-se de ter instalado em sua máquina:

- [Node.js](https://nodejs.org/) (versão 18 ou superior)
- [MySQL](https://www.mysql.com/) (versão 8 ou superior)
- [Git](https://git-scm.com/)

---

##  Configuração do Banco de Dados

1. Abra o **MySQL Workbench** ou seu cliente MySQL preferido.

2. Crie o banco de dados:
   ```sql
   CREATE DATABASE paises_copa;
   ```

3. Importe o arquivo `.sql` fornecido:
   - No MySQL Workbench: vá em **Server > Data Import**, selecione o arquivo `paises_copa.sql` e clique em **Start Import**.
   - Ou via terminal:
     ```bash
     mysql -u root -p paises_copa < paises_copa.sql
     ```

4. Verifique se a tabela `pais` foi criada corretamente:
   ```sql
   USE paises_copa;
   SHOW TABLES;
   ```

---

##  Como Rodar o Projeto

### 1. Clone o repositório

```bash
git clone https://github.com/AdryanCostaSilva/paises-copa-do-mundo.git
cd seu-repositorio
```

### 2. Configure e inicie o Backend

```bash
cd backend
npm install
```

Antes de iniciar, verifique as credenciais do banco de dados no arquivo `db.js`:

```js
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'SUA_SENHA_AQUI',  // ← altere para sua senha
    database: 'paises_copa'
});
```

Inicie o servidor:

```bash
npm start
```

O backend estará rodando em: **http://localhost:3000**

---

### 3. Configure e inicie o Frontend

Abra um novo terminal:

```bash
cd frontend
npm install
npm run dev
```

O frontend estará disponível em: **http://localhost:5173**

---

##  Endpoints da API

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/paises` | Lista todos os países |
| GET | `/paises/:id` | Retorna um país pelo ID |
| POST | `/paises` | Cadastra um novo país |
| PUT | `/paises/:id` | Atualiza um país existente |
| DELETE | `/paises/:id` | Remove um país |

---

##  Telas do Sistema

- **Home (`/`)** — Listagem de todos os países com rolagem infinita e busca por nome.
- **Gerenciar (`/gerencia`)** — Cadastro, edição e exclusão de países.
- **Detalhes (`/pais/:id`)** — Visualização detalhada de um país.

---

##  Funcionalidades

- Listagem com rolagem infinita (carrega 10 por vez)
- Busca em tempo real por nome do país
- Cadastro de novos países via modal
- Edição de países existentes
- Exclusão com confirmação
- Validações no backend com mensagens de erro no frontend
- Exibição de bandeiras via [flagcdn.com](https://flagcdn.com)

---

##  Autor

**Adryan Costa Silva**