const mongoose = require("mongoose");
const Donation = require("./Donation");

const requestSchema = new mongoose.Schema(
  {
    donation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Donation",
      required: true,
    },
    recipient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    status: {
      type: String,
      enum: ["PENDING", "APPROVED", "REJECTED", "PICKED"],
      default: "PENDING",
    },
  },
  { timestamps: true }
);

/**
 * Member 4 logic:
 * Before saving a NEW request:
 *  - check the donation exists
 *  - check donation has a donor
 *  - check donation is AVAILABLE
 *  - prevent duplicate active requests
 *  - update donation.status to "REQUESTED"
 */
requestSchema.pre("save", async function (next) {
  if (!this.isNew) return next();

  try {
    const donation = await Donation.findById(this.donation).populate("donor");

    if (!donation) {
      return next(new Error("Donation not found"));
    }

    if (!donation.donor) {
      return next(new Error("Donation is not linked to a donor"));
    }

    if (donation.status !== "AVAILABLE") {
      return next(new Error("Donation is not available for requests"));
    }

    const Request = mongoose.model("Request");
    const existing = await Request.findOne({
      donation: this.donation,
      recipient: this.recipient,
      status: { $in: ["PENDING", "APPROVED"] },
    });

    if (existing) {
      return next(
        new Error("You already have an active request for this donation")
      );
    }

    donation.status = "REQUESTED";
    await donation.save();

    return next();
  } catch (err) {
    return next(err);
  }
});

module.exports = mongoose.model("Request", requestSchema);
