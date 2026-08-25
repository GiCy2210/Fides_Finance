const { DataTypes } = require("sequelize");
const { v4: uuidv4 } = require("uuid");
const sequelize = require("../config/database");

const Category = sequelize.define("Category", {
  id: { type: DataTypes.UUID, defaultValue: () => uuidv4(), primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  icon: { type: DataTypes.STRING, allowNull: true },
  color: { type: DataTypes.STRING, allowNull: true },
  type: { type: DataTypes.ENUM("receita", "despesa"), allowNull: false, defaultValue: "despesa" },
}, {
  tableName: "categories",
  timestamps: false,
});

Category.prototype.toJSON = function () {
  const { id, name, icon, color, type } = this.get();
  return { id, name, icon, color, type };
};

module.exports = Category;
