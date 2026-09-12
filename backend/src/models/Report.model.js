import mongoose from "mongoose";

const reportSchema = new mongoose.Schema(
  {
    ad: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Ad",
      required: true,
      index: true,
    },

    reporter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    reason: {
      type: String,
      required: true,
      trim: true,
      enum: [
        "Fraud or Scam",
        "Misleading Information",
        "Prohibited Content",
        "Copyright or Intellectual Property",
        "Harassment or Abuse",
        "Suspicious Activity",
        "Other",
      ],
    },

    description: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: "",
    },

    status: {
      type: String,
      enum: ["pending", "reviewed", "resolved", "dismissed"],
      default: "pending",
      index: true,
    },
  },
  {
    timestamps: true,
  },
);

reportSchema.index({ ad: 1, reporter: 1 }, { unique: true });

const Report = mongoose.model("Report", reportSchema);

export default Report;
