import api from "./api";

export const getCredits = () => {
  return api.get("/credits");
};

export const getCreditTransactions = (params = {}) => {
  return api.get("/credits/transactions", {
    params,
  });
};

export const createCreditOrder = (packageKey) => {
  return api.post("/credits/orders", {
    packageKey,
  });
};

export const verifyCreditPayment = ({
  razorpay_order_id,
  razorpay_payment_id,
  razorpay_signature,
}) => {
  return api.post("/credits/orders/verify", {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
  });
};
