
const mongoose = require("mongoose");

const loginLogSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
    },

    ipAddress: {
      type: String,
      default: "Unknown",
    },

    status: {
      type: String,
      enum: ["SUCCESS", "FAILED"],
      required: true,
    },

    userAgent: {
      type: String,
      default: "Unknown",
    },
  },
  {
    timestamps: true,
  }
);

const LoginLog = mongoose.model("LoginLog", loginLogSchema);

module.exports = LoginLog;