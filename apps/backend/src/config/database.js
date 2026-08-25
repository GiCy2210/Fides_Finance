const path = require("path");
const { Sequelize } = require("sequelize");

const storage = process.env.DATABASE_STORAGE || path.join(__dirname, "..", "..", "data", "fides.sqlite");

const sequelize = new Sequelize({
  dialect: "sqlite",
  storage,
  logging: false,
});

module.exports = sequelize;
