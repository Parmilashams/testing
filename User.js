const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },

    email: { type: String, required: true, unique: true },

    password: { type: String, required: true },

    role: {
      type: String,
      enum: ["DONOR", "RECIPIENT", "ADMIN", "MONITOR"],
      default: "RECIPIENT"
    },

    // >>> ONLY THIS FIELD IS ADDED (NOTHING ELSE CHANGED)
    status: { type: Boolean, default: true },

    address: { type: String },
    city: { type: String },
    phone: { type: String }
  },
  { timestamps: true }
);

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();

  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (err) {
    next(err);
  }
});


userSchema.methods.matchPassword = async function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model("User", userSchema);
module.exports = User;


//"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5MTkyMTIxMWJkMjZkNjYwZmQ2ZGExOCIsImlhdCI6MTc2MzI1NDU2MSwiZXhwIjoxNzYzODU5MzYxfQ.bbrjDMt4XcZLBunt-qj9qok0ex17f5XMRTzwJowDu-A"

//eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5MTkzMDNjMWJkMjZkNjYwZmQ2ZGEyMCIsImlhdCI6MTc2MzI1ODQyOCwiZXhwIjoxNzYzODYzMjI4fQ.0tIgH-v_sHrsyJc3H6jXKdyJNLp2B_JHdb3W_1GP0U0
//6919303c1bd26d660fd6da20