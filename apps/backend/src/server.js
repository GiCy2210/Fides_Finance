require("dotenv").config();
const fs = require("fs");
const path = require("path");
const app = require("./app");
const { sequelize } = require("./models");

const PORT = process.env.PORT || 5000;

async function start() {
  const dataDir = path.dirname(process.env.DATABASE_STORAGE || path.join(__dirname, "..", "data", "fides.sqlite"));
  fs.mkdirSync(dataDir, { recursive: true });

  await sequelize.authenticate();
  await sequelize.sync(); // cria as tabelas se não existirem

  app.listen(PORT, () => {
    console.log(`Fides Finance API rodando em http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error("Falha ao iniciar o servidor:", err);
  process.exit(1);
});
