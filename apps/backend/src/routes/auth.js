const express = require("express");
const jwt = require("jsonwebtoken");
const { User } = require("../models");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

function issueToken(user) {
  return jwt.sign({ sub: user.id }, process.env.JWT_SECRET, { expiresIn: "6h" });
}

router.post("/register", async (req, res) => {
  const { name, email, password } = req.body || {};

  if (!name?.trim() || !email?.trim() || !password) {
    return res.status(400).json({ error: "name, email e password são obrigatórios" });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: "A senha deve ter ao menos 6 caracteres" });
  }

  const normalizedEmail = email.trim().toLowerCase();
  const existing = await User.findOne({ where: { email: normalizedEmail } });
  if (existing) {
    return res.status(409).json({ error: "Já existe uma conta com este e-mail" });
  }

  const user = User.build({ name: name.trim(), email: normalizedEmail });
  user.setPassword(password);
  await user.save();

  res.status(201).json({ user, access_token: issueToken(user) });
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body || {};
  const normalizedEmail = (email || "").trim().toLowerCase();

  const user = await User.findOne({ where: { email: normalizedEmail } });
  if (!user || !user.checkPassword(password || "")) {
    return res.status(401).json({ error: "E-mail ou senha inválidos" });
  }

  res.json({ user, access_token: issueToken(user) });
});

router.get("/me", requireAuth, async (req, res) => {
  const user = await User.findByPk(req.userId);
  if (!user) return res.status(404).json({ error: "Usuário não encontrado" });
  res.json(user);
});

module.exports = router;
