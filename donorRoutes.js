const express = require("express");
const {
  createDonor,
  getDonors,
  getDonorById,
  updateDonor,
  deleteDonor,
  createDonation
} = require("../controllers/donorController");

const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

// All donor routes require a logged-in DONOR
router.use(protect, authorize("DONOR"));

/* -------------------- DONOR CRUD -------------------- */

// POST /api/donor/
router.post("/", createDonor);

// GET /api/donor/
router.get("/", getDonors);

// GET /api/donor/:id
router.get("/:id", getDonorById);

// PUT /api/donor/:id
router.put("/:id", updateDonor);

// DELETE /api/donor/:id
router.delete("/:id", deleteDonor);


/* -------------------- DONATION ROUTES (ITERATION 1) -------------------- */

// POST /api/donor/donations
router.post("/donations", createDonation);

module.exports = router;
