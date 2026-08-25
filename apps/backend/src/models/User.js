const { DataTypes } = require("sequelize");
const { v4: uuidv4 } = require("uuid");
const bcrypt = require("bcryptjs");
const sequelize = require("../config/database");

const User = sequelize.define("User", {
  id: { type: DataTypes.UUID, defaultValue: () => uuidv4(), primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  passwordHash: { type: DataTypes.STRING, allowNull: false },
}, {
  tableName: "users",
  timestamps: true,
});

User.prototype.setPassword = function (password) {
  this.passwordHash = bcrypt.hashSync(password, 10);
};

User.prototype.checkPassword = function (password) {
  return bcrypt.compareSync(password, this.passwordHash);
};

User.prototype.toJSON = function () {
  const { id, name, email, createdAt } = this.get();
  return { id, name, email, created_at: createdAt };
};

module.exports = User;
