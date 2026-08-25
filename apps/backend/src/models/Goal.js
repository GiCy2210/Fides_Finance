const { DataTypes } = require("sequelize");
const { v4: uuidv4 } = require("uuid");
const sequelize = require("../config/database");

const Goal = sequelize.define("Goal", {
  id: { type: DataTypes.UUID, defaultValue: () => uuidv4(), primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  targetAmount: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
  currentAmount: { type: DataTypes.DECIMAL(12, 2), allowNull: false, defaultValue: 0 },
  deadline: { type: DataTypes.DATEONLY, allowNull: true },
}, {
  tableName: "goals",
  timestamps: false,
});

Goal.prototype.toJSON = function () {
  const { id, name, targetAmount, currentAmount, deadline } = this.get();
  const target = parseFloat(targetAmount);
  const current = parseFloat(currentAmount);
  const progress = target > 0 ? Math.round((current / target) * 10000) / 100 : 0;
  return {
    id,
    name,
    target_amount: target,
    current_amount: current,
    deadline,
    progress_percent: progress,
  };
};

module.exports = Goal;
