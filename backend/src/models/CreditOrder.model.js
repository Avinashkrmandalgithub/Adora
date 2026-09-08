import mongoose from "mongoose";

const creditOrderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    credits: {
      type: Number,
      required: true,
      min: 1,
    },

    amount: {
      type: Number,
      required: true,
      min: 0,
    },

    currency: {
      type: String,
      default: "INR",
      uppercase: true,
    },

    status: {
      type: String,
      enum: ["PENDING", "PAID", "FAILED", "CANCELLED"],
      default: "PENDING",
      index: true,
    },

    paymentProvider: {
      type: String,
      enum: ["NONE", "RAZORPAY", "STRIPE"],
      default: "NONE",
    },

    paymentOrderId: {
      type: String,
      default: null,
      unique: true,
      sparse: true,
    },

    paymentId: {
      type: String,
      default: null,
    },

    creditedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

creditOrderSchema.index({
  user: 1,
  createdAt: -1,
});

const CreditOrder = mongoose.model("CreditOrder", creditOrderSchema);

export default CreditOrder;
