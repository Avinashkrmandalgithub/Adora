import {
  createCreditOrder,
  verifyCreditPayment,
} from "../services/creditOrder.service.js";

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

export const verifyCreditPaymentController = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
      req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({
        success: false,
        message: "Payment verification details are required",
      });
    }

    const result = await verifyCreditPayment({
      userId: req.user.userId,
      razorpayOrderId: razorpay_order_id,
      razorpayPaymentId: razorpay_payment_id,
      razorpaySignature: razorpay_signature,
    });

    return res.status(200).json({
      success: true,
      message: result.alreadyProcessed
        ? "Payment was already processed"
        : "Payment verified and credits added successfully",
      data: {
        orderId: result.order._id,
        status: result.order.status,
        credits: result.order.credits,
        currentBalance: result.credits,
      },
    });
  } catch (error) {
    console.error("Payment verification error:", error);

    return res.status(400).json({
      success: false,
      message: error.message || "Payment verification failed",
    });
  }
};
