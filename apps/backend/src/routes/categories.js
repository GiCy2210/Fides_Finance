const express = require("express");
const { Category } = require("../models");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();
router.use(requireAuth);

router.get("/", async (req, res) => {
  const categories = await Category.findAll({ where: { userId: req.userId } });
  res.json(categories);
});

router.post("/", async (req, res) => {
  const { name, icon, color, type } = req.body || {};
  if (!name?.trim()) {
    return res.status(400).json({ error: "name é obrigatório" });
  }

  const category = await Category.create({
    userId: req.userId,
    name: name.trim(),
    icon,
    color,
    type: type || "despesa",
  });
  res.status(201).json(category);
});

router.put("/:id", async (req, res) => {
  const category = await Category.findOne({ where: { id: req.params.id, userId: req.userId } });
  if (!category) return res.status(404).json({ error: "Categoria não encontrada" });

  const { name, icon, color, type } = req.body || {};
  if (name !== undefined) category.name = name;
  if (icon !== undefined) category.icon = icon;
  if (color !== undefined) category.color = color;
  if (type !== undefined) category.type = type;
  await category.save();

  res.json(category);
});

router.delete("/:id", async (req, res) => {
  const category = await Category.findOne({ where: { id: req.params.id, userId: req.userId } });
  if (!category) return res.status(404).json({ error: "Categoria não encontrada" });
  await category.destroy();
  res.status(204).send();
});

module.exports = router;
