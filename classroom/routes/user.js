const express = require("express");
const router = express.Router();

// GET /users
router.get("/", (req, res) => {
  res.send("GET for users");
});

// GET /users/:id
router.get("/:id", (req, res) => {
  res.send(`GET for user id ${req.params.id}`);
});

// POST /users
router.post("/", (req, res) => {
  res.send("POST for users");
});

// DELETE /users/:id

router.delete("/:id", (req, res) => {
  res.send(`DELETE for user id ${req.params.id}`);
});

module.exports = router;