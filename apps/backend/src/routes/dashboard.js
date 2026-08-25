const express = require("express");
const { Op, fn, col } = require("sequelize");
const { Transaction, Category } = require("../models");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();
router.use(requireAuth);

function monthStart(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-01`;
}

// Item 02 — resumo de saldos, receitas e despesas do mês atual
router.get("/summary", async (req, res) => {
  const today = new Date();
  const start = monthStart(today);
  const end = today.toISOString().slice(0, 10);

  const where = { userId: req.userId, date: { [Op.gte]: start, [Op.lte]: end } };

  const [receitasRow] = await Transaction.findAll({
    where: { ...where, type: "receita" },
    attributes: [[fn("COALESCE", fn("SUM", col("amount")), 0), "total"]],
    raw: true,
  });
  const [despesasRow] = await Transaction.findAll({
    where: { ...where, type: "despesa" },
    attributes: [[fn("COALESCE", fn("SUM", col("amount")), 0), "total"]],
    raw: true,
  });

  const totalReceitas = parseFloat(receitasRow?.total || 0);
  const totalDespesas = parseFloat(despesasRow?.total || 0);

  const recent = await Transaction.findAll({
    where: { userId: req.userId },
    include: [{ model: Category, as: "category" }],
    order: [["date", "DESC"]],
    limit: 5,
  });

  res.json({
    month: `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}`,
    total_receitas: totalReceitas,
    total_despesas: totalDespesas,
    saldo: totalReceitas - totalDespesas,
    recent_transactions: recent,
  });
});

module.exports = router;
