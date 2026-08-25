const { DataTypes } = require("sequelize");
const { v4: uuidv4 } = require("uuid");
const sequelize = require("../config/database");

const Transaction = sequelize.define("Transaction", {
  id: { type: DataTypes.UUID, defaultValue: () => uuidv4(), primaryKey: true },
  type: { type: DataTypes.ENUM("receita", "despesa"), allowNull: false },
  amount: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
  description: { type: DataTypes.STRING, allowNull: true },
  date: { type: DataTypes.DATEONLY, allowNull: false },
}, {
  tableName: "transactions",
  timestamps: true,
  updatedAt: false,
});

Transaction.prototype.toJSON = function () {
  const { id, type, amount, description, date, category } = this.get({ plain: true });
  return {
    id,
    type,
    amount: parseFloat(amount),
    description,
    date,
    category: category
      ? { id: category.id, name: category.name, icon: category.icon, color: category.color, type: category.type }
      : null,
  };
};

module.exports = Transaction;
