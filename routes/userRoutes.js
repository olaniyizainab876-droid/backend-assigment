const express = require("express");

const {
  register,
  login,
  updateUser,
  deleteUser,
  logout,
} = require("../controller/userController");

const { verifyToken } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", register);

router.post("/login", login);

router.put("/update", verifyToken, updateUser);

router.delete("/delete", verifyToken, deleteUser);

router.post("/logout", verifyToken, logout);

module.exports = router;
