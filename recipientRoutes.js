const express = require("express");
const router = express.Router();

const Donation = require("../models/Donation");
const Request = require("../models/Request");
const { protect, authorize } = require("../middleware/authMiddleware");



router.get("/donations", protect, authorize("RECIPIENT"), async (req, res) => {   //get recipient request
  try {
    const { city, category, search } = req.query;

    let filter = { status: "AVAILABLE" };

    if (city) filter.city = city;
    if (category) filter.category = category;
    if (search)
      filter.title = { $regex: search, $options: "i" };

    const donations = await Donation.find(filter)
      .populate("donor", "name city");

    return res.json(donations);
  } catch (err) {
    console.error("Browse error:", err);
    return res.status(500).json({ message: "Server error" });
  }
});



router.post("/requests/:donationId", //post recipient request 
  protect, authorize("RECIPIENT"),
  async (req, res) => {
    try {
      const donation = await Donation.findById(req.params.donationId);

      if (!donation)
        return res.status(404).json({ message: "Donation not found" });

      if (donation.status !== "AVAILABLE")
        return res.status(400).json({ message: "Donation already requested" });

      const request = await Request.create({        // Create request
        donation: donation._id,
        recipient: req.user._id
      });

      donation.status = "REQUESTED";
      await donation.save();

      return res.status(201).json({
        message: "Request submitted",
        request
      });
    } catch (err) {
      console.error("Request error:", err);
      return res.status(500).json({ message: "Server error" });
    }
  }
);



router.get("/my-requests",  //get recipient requests
  protect, authorize("RECIPIENT"),
  async (req, res) => {
    try {
      const requests = await Request.find({ recipient: req.user._id })
        .populate({
          path: "donation",
          populate: { path: "donor", select: "name city" }
        });

      return res.json(requests);
    } catch (err) {
      console.error("My requests error:", err);
      return res.status(500).json({ message: "Server error" });
    }
  }
);

module.exports = router;
