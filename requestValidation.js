const Donation = require("../models/Donations");
const Request = require("../models/Request");
const validateDonationForRequest = async (req, res, next) => {
  try {
    const donationId = req.params.donationId;

    const donation = await Donation.findById(donationId).populate("donor");

    if (!donation) {
      return res.status(404).json({ message: "Donation not found" });
    }

    if (!donation.donor) {
      return res
        .status(400)
        .json({ message: "Donation is not linked to a donor" });
    }

    if (donation.status !== "AVAILABLE") {
      return res
        .status(400)
        .json({ message: "Donation is not available for requests" });
    }

    req.donation = donation;
    next();
  } catch (err) {
    console.error("validateDonationForRequest error:", err);
    return res
      .status(500)
      .json({ message: "Server error validating donation" });
  }
};

const preventDuplicateRequest = async (req, res, next) => {
  try {
    const donationId = req.params.donationId;
    const recipientId = req.user._id;

    const existing = await Request.findOne({
      donation: donationId,
      recipient: recipientId,
      status: { $in: ["PENDING", "APPROVED"] },
    });

    if (existing) {
      return res.status(400).json({
        message: "You already have an active request for this donation",
      });
    }

    next();
  } catch (err) {
    console.error("preventDuplicateRequest error:", err);
    return res
      .status(500)
      .json({ message: "Server error checking existing request" });
  }
};

module.exports = { validateDonationForRequest, preventDuplicateRequest };
