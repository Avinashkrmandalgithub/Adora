import CreditOrder from "../models/CreditOrder.model.js";
import { CREDIT_PACKAGES } from "../config/creditPackages.js";
import { createRazorpayOrder } from "./razorpay.service.js";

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
