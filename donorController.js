const Donor = require("../models/donor");

// Create donor
exports.createDonor = async (req, res) => {
  try {
    const donor = new Donor(req.body);
    await donor.save();

    res.status(201).json({
      message: "Donor created successfully",
      donor,
    });
  } catch (err) {
    res.status(500).json({ message: "Error creating donor", error: err });
  }
};

// Get all donors
exports.getDonors = async (req, res) => {
  try {
    const donors = await Donor.find();
    res.status(200).json(donors);
  } catch (err) {
    res.status(500).json({ message: "Error fetching donors", error: err });
  }
};

// Get donor by ID
exports.getDonorById = async (req, res) => {
  try {
    const donor = await Donor.findById(req.params.id);

    if (!donor) {
      return res.status(404).json({ message: "Donor not found" });
    }

    res.status(200).json(donor);
  } catch (err) {
    res.status(500).json({ message: "Error fetching donor", error: err });
  }
};

// Update donor
exports.updateDonor = async (req, res) => {
  try {
    const donor = await Donor.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!donor) {
      return res.status(404).json({ message: "Donor not found" });
    }

    res.status(200).json({
      message: "Donor updated successfully",
      donor,
    });
  } catch (err) {
    res.status(500).json({ message: "Error updating donor", error: err });
  }
};

// Delete donor
exports.deleteDonor = async (req, res) => {
  try {
    const donor = await Donor.findByIdAndDelete(req.params.id);

    if (!donor) {
      return res.status(404).json({ message: "Donor not found" });
    }

    res.status(200).json({ message: "Donor deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting donor", error: err });
  }
};
const Donation = require("../models/Donations");

// Create a donation (Iteration 1 main task)
exports.createDonation = async (req, res) => {
  try {
    const { name, quantity, expiry, photoURL, description } = req.body;

    // donorID will come from the logged-in user
    const donation = new Donation({
      name,
      quantity,
      expiry,
      photoURL,
      description,
      donorID: req.user.id, // your auth middleware sets this
    });

    await donation.save();

    res.status(201).json({
      message: "Donation created successfully",
      donation,
    });
  } catch (error) {
    console.error("Error creating donation:", error);
    res.status(500).json({
      message: "Error creating donation",
      error: error.message,
    });
  }
};
