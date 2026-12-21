const express = require("express");
const router = express.Router();
const {
    getAllUsers,
    deleteUser
} = require("../controllers/userController");
const { protect, adminOnly } = require("../middleware/authMiddleware");
// Get all users (Admin only)
router.get("/", protect, adminOnly, getAllUsers);
// Delete a user (Admin only)
router.delete("/:id", protect, adminOnly, deleteUser);
module.exports = router;
