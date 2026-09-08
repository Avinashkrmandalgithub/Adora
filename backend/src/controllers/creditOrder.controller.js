import { createCreditOrder } from "../services/creditOrder.service.js";

export const createCreditOrderController = async (req, res) => {
  try {
    const { packageKey } = req.body;

    if (!packageKey) {
      return res.status(400).json({
        success: false,
        message: "packageKey is required",
      });
    }

    const { creditOrder, razorpayOrder } = await createCreditOrder(
      req.user.userId,
      packageKey,
    );

    return res.status(201).json({
      success: true,
      message: "Credit order created successfully",
      data: {
        orderId: creditOrder._id,
        credits: creditOrder.credits,
        amount: creditOrder.amount,
        currency: creditOrder.currency,

        razorpay: {
          orderId: razorpayOrder.id,
          amount: razorpayOrder.amount,
          currency: razorpayOrder.currency,
        },
      },
    });
  } catch (error) {
    console.error("Create credit order error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create credit order",
    });
  }
};
