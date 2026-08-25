const express = require("express");
const { Op, fn, col } = require("sequelize");
const { Transaction, Category } = require("../models");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();
router.use(requireAuth);

function monthRange(monthStr) {
  const [year, month] = monthStr
    ? monthStr.split("-").map(Number)
    : [new Date().getFullYear(), new Date().getMonth() + 1];
  const start = `${year}-${String(month).padStart(2, "0")}-01`;
  const nextMonth = month === 12 ? 1 : month + 1;
  const nextYear = month === 12 ? year + 1 : year;
  const end = `${nextYear}-${String(nextMonth).padStart(2, "0")}-01`;
  return { start, end, label: `${year}-${String(month).padStart(2, "0")}` };
}

// Item 07 — dados agregados por categoria, prontos para gráfico de pizza/barras
router.get("/by-category", async (req, res) => {
  const { start, end } = monthRange(req.query.month);

  const rows = await Transaction.findAll({
    where: { userId: req.userId, date: { [Op.gte]: start, [Op.lt]: end } },
    include: [{ model: Category, as: "category", attributes: [] }],
    attributes: [
      [col("category.name"), "category"],
      [col("category.color"), "color"],
      "type",
      [fn("COALESCE", fn("SUM", col("Transaction.amount")), 0), "total"],
    ],
    group: ["category.id", "Transaction.type"],
    raw: true,
  });

  res.json(
    rows.map((r) => ({
      category: r.category,
      color: r.color,
      type: r.type,
      total: parseFloat(r.total),
    }))
  );
});

// Item 10 — exportação em CSV (base para depois gerar PDF também)
router.get("/export", async (req, res) => {
  const { start, end, label } = monthRange(req.query.month);

  const transactions = await Transaction.findAll({
    where: { userId: req.userId, date: { [Op.gte]: start, [Op.lt]: end } },
    include: [{ model: Category, as: "category" }],
    order: [["date", "ASC"]],
  });

  const lines = ["Data,Tipo,Categoria,Descrição,Valor"];
  for (const t of transactions) {
    const row = [
      t.date,
      t.type,
      t.category ? t.category.name : "",
      (t.description || "").replace(/,/g, " "),
      parseFloat(t.amount).toFixed(2),
    ];
    lines.push(row.join(","));
  }

  res.setHeader("Content-Type", "text/csv");
  res.setHeader("Content-Disposition", `attachment; filename=fides-finance-${label}.csv`);
  res.send(lines.join("\n"));
});

module.exports = router;
