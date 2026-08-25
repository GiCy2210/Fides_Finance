const express = require("express");
const { Op } = require("sequelize");
const { Transaction, Category } = require("../models");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();
router.use(requireAuth);

// Item 05 (extrato) + Item 06 (filtros por período/tipo/categoria)
router.get("/", async (req, res) => {
  const { start_date, end_date, type, category_id } = req.query;
  const where = { userId: req.userId };

  if (start_date || end_date) {
    where.date = {};
    if (start_date) where.date[Op.gte] = start_date;
    if (end_date) where.date[Op.lte] = end_date;
  }
  if (type) where.type = type;
  if (category_id) where.categoryId = category_id;

  const transactions = await Transaction.findAll({
    where,
    include: [{ model: Category, as: "category" }],
    order: [["date", "DESC"]],
  });
  res.json(transactions);
});

// Item 03 — lançamento de receitas e despesas
router.post("/", async (req, res) => {
  const { type, amount, date, description, category_id } = req.body || {};

  if (!["receita", "despesa"].includes(type)) {
    return res.status(400).json({ error: "type deve ser 'receita' ou 'despesa'" });
  }
  if (amount === undefined || Number(amount) <= 0) {
    return res.status(400).json({ error: "amount deve ser maior que zero" });
  }
  if (!date) {
    return res.status(400).json({ error: "date é obrigatório (YYYY-MM-DD)" });
  }

  const transaction = await Transaction.create({
    userId: req.userId,
    categoryId: category_id || null,
    type,
    amount,
    description,
    date,
  });

  const withCategory = await Transaction.findByPk(transaction.id, {
    include: [{ model: Category, as: "category" }],
  });
  res.status(201).json(withCategory);
});

router.put("/:id", async (req, res) => {
  const transaction = await Transaction.findOne({ where: { id: req.params.id, userId: req.userId } });
  if (!transaction) return res.status(404).json({ error: "Transação não encontrada" });

  const { type, amount, description, date, category_id } = req.body || {};
  if (type !== undefined) transaction.type = type;
  if (amount !== undefined) transaction.amount = amount;
  if (description !== undefined) transaction.description = description;
  if (date !== undefined) transaction.date = date;
  if (category_id !== undefined) transaction.categoryId = category_id;
  await transaction.save();

  const withCategory = await Transaction.findByPk(transaction.id, {
    include: [{ model: Category, as: "category" }],
  });
  res.json(withCategory);
});

router.delete("/:id", async (req, res) => {
  const transaction = await Transaction.findOne({ where: { id: req.params.id, userId: req.userId } });
  if (!transaction) return res.status(404).json({ error: "Transação não encontrada" });
  await transaction.destroy();
  res.status(204).send();
});

module.exports = router;
