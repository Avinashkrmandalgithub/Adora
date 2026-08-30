import mongoose from "mongoose";

const creditTransactionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    type: {
      type: String,
      enum: ["CREDIT", "DEBIT"],
      required: true,
    },

    amount: {
      type: Number,
      required: true,
      min: 1,
    },

    balanceAfter: {
      type: Number,
      required: true,
      min: 0,
    },

    reason: {
      type: String,
      enum: ["PROMOTION", "PAYMENT", "REFUND", "ADMIN_ADJUSTMENT"],
      required: true,
    },

    referenceId: {
      type: mongoose.Schema.Types.ObjectId,
      default: null,
    },

    referenceType: {
      type: String,
      enum: ["Ad", "Payment", null],
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

creditTransactionSchema.index({
  user: 1,
  createdAt: -1,
});

const CreditTransaction = mongoose.model(
  "CreditTransaction",
  creditTransactionSchema,
);

export default CreditTransaction;
