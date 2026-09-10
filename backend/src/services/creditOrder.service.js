import mongoose from "mongoose";

import CreditOrder from "../models/CreditOrder.model.js";
import User from "../models/User.model.js";
import CreditTransaction from "../models/CreditTransaction.model.js";

import { CREDIT_PACKAGES } from "../config/creditPackages.js";

import {
  createRazorpayOrder,
  verifyPaymentSignature,
} from "./razorpay.service.js";

export const createCreditOrder = async (userId, packageKey) => {
  const selectedPackage = CREDIT_PACKAGES[packageKey];

  if (!selectedPackage) {
    throw new Error("Invalid credit package");
  }

  const { credits, amount } = selectedPackage;

  // 1. Create our internal order first
  const creditOrder = await CreditOrder.create({
    user: userId,
    credits,
    amount,
    currency: "INR",
    status: "PENDING",
    paymentProvider: "RAZORPAY",
  });

  try {
    // 2. Create Razorpay order
    const razorpayOrder = await createRazorpayOrder({
      amount,
      currency: "INR",
      receipt: creditOrder._id.toString(),
    });

    // 3. Save Razorpay order ID
    creditOrder.paymentOrderId = razorpayOrder.id;

    await creditOrder.save();

    return {
      creditOrder,
      razorpayOrder,
    };
  } catch (error) {
    // Razorpay order creation failed.
    // Our internal order should not remain usable.
    creditOrder.status = "FAILED";
    await creditOrder.save();

    throw error;
  }
};

export const verifyCreditPayment = async ({
  userId,
  razorpayOrderId,
  razorpayPaymentId,
  razorpaySignature,
}) => {
  // 1. Verify Razorpay signature
  const isValid = verifyPaymentSignature({
    orderId: razorpayOrderId,
    paymentId: razorpayPaymentId,
    signature: razorpaySignature,
  });

  if (!isValid) {
    throw new Error("Invalid payment signature");
  }

  const session = await mongoose.startSession();

  try {
    session.startTransaction();

    // 2. Find our CreditOrder
    const order = await CreditOrder.findOne({
      paymentOrderId: razorpayOrderId,
      user: userId,
    }).session(session);

    if (!order) {
      throw new Error("Credit order not found");
    }

    // 3. Idempotency protection
    if (order.status === "PAID") {
      await session.commitTransaction();

      return {
        alreadyProcessed: true,
        order,
      };
    }

    if (order.status !== "PENDING") {
      throw new Error("Credit order is not payable");
    }

    // 4. Get user
    const user = await User.findById(userId).session(session);

    if (!user) {
      throw new Error("User not found");
    }

    // 5. Add credits
    user.credits += order.credits;
    await user.save({ session });

    // 6. Mark order as PAID
    order.status = "PAID";
    order.paymentId = razorpayPaymentId;
    order.creditedAt = new Date();

    await order.save({ session });

    // 7. Create credit transaction
    await CreditTransaction.create(
      [
        {
          user: userId,
          type: "CREDIT",
          amount: order.credits,
          balanceAfter: user.credits,
          reason: "PAYMENT",
          referenceId: order._id,
          referenceType: "CreditOrder",
        },
      ],
      { session },
    );

    await session.commitTransaction();

    return {
      alreadyProcessed: false,
      order,
      credits: user.credits,
    };
  } catch (error) {
    await session.abortTransaction();
    throw error;
  } finally {
    session.endSession();
  }
};
