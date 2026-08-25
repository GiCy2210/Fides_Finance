const express = require("express");
const { Goal } = require("../models");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();
router.use(requireAuth);

router.get("/", async (req, res) => {
  const goals = await Goal.findAll({ where: { userId: req.userId } });
  res.json(goals);
});

router.post("/", async (req, res) => {
  const { name, target_amount, current_amount, deadline } = req.body || {};
  if (!name?.trim() || !target_amount) {
    return res.status(400).json({ error: "name e target_amount são obrigatórios" });
  }

  const goal = await Goal.create({
    userId: req.userId,
    name: name.trim(),
    targetAmount: target_amount,
    currentAmount: current_amount || 0,
    deadline: deadline || null,
  });
  res.status(201).json(goal);
});

router.put("/:id", async (req, res) => {
  const goal = await Goal.findOne({ where: { id: req.params.id, userId: req.userId } });
  if (!goal) return res.status(404).json({ error: "Meta não encontrada" });

  const { name, target_amount, current_amount, deadline } = req.body || {};
  if (name !== undefined) goal.name = name;
  if (target_amount !== undefined) goal.targetAmount = target_amount;
  if (current_amount !== undefined) goal.currentAmount = current_amount;
  if (deadline !== undefined) goal.deadline = deadline;
  await goal.save();

  res.json(goal);
});

router.delete("/:id", async (req, res) => {
  const goal = await Goal.findOne({ where: { id: req.params.id, userId: req.userId } });
  if (!goal) return res.status(404).json({ error: "Meta não encontrada" });
  await goal.destroy();
  res.status(204).send();
});

module.exports = router;
