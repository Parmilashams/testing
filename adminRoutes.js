const express = require("express");
const router = express.Router();

const User = require("../models/User");
const { protect, authorize } = require("../middleware/authMiddleware");

/**
 * @route GET /api/admin/users
 * @desc Get all users (Admin only)
 */
router.get("/users", protect, authorize("ADMIN"), async (req, res) => {
  try {
    const users = await User.find().select("-password");
    return res.json(users);
  } catch (err) {
    console.error("Admin get users error:", err);
    return res.status(500).json({ message: "Server error" });
  }
});

/**
 * @route PATCH /api/admin/users/:id/role
 * @desc Update a user's role (Admin only)
 */
router.patch("/users/:id/role", protect, authorize("ADMIN"), async (req, res) => {
  try {
    const { role } = req.body;

    if (!["DONOR", "RECIPIENT", "ADMIN", "MONITOR"].includes(role)) {
      return res.status(400).json({ message: "Invalid role value" });
    }

    const user = await User.findById(req.params.id);

    if (!user) return res.status(404).json({ message: "User not found" });

    user.role = role;
    await user.save();

    return res.json({ message: "User role updated", user });
  } catch (err) {
    console.error("Role update error:", err);
    return res.status(500).json({ message: "Server error" });
  }
});

/**
 * @route PATCH /api/admin/users/:id/status
 * @desc Activate/Deactivate user (Admin only)
 */
router.patch("/users/:id/status", protect, authorize("ADMIN"), async (req, res) => {
  try {
    const { status } = req.body;

    if (status === undefined)
      return res.status(400).json({ message: "Status is required" });

    const user = await User.findById(req.params.id);

    if (!user) return res.status(404).json({ message: "User not found" });

    user.status = status;
    await user.save();

    return res.json({ message: "Account status updated", user });
  } catch (err) {
    console.error("Status update error:", err);
    return res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
