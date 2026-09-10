import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Check,
  Coins,
  CreditCard,
  Loader2,
  RefreshCw,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

const packages = [
  {
    key: "SMALL",
    credits: 50,
    amount: 49,
    label: "Starter",
  },
  {
    key: "MEDIUM",
    credits: 120,
    amount: 99,
    label: "Popular",
    popular: true,
  },
  {
    key: "LARGE",
    credits: 300,
    amount: 199,
    label: "Best Value",
  },
  {
    key: "PREMIUM",
    credits: 800,
    amount: 499,
    label: "Premium",
  },
];

const Credits = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [balance, setBalance] = useState(0);
  const [loadingBalance, setLoadingBalance] = useState(true);

  const [processingPackage, setProcessingPackage] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchBalance = async () => {
    try {
      setLoadingBalance(true);

      const response = await api.get("/credits");

      const credits =
        response.data?.data?.credits ?? response.data?.data?.balance ?? 0;

      setBalance(credits);
    } catch (error) {
      console.error("Failed to fetch credits:", error);

      setError(
        error.response?.data?.message || "Unable to load credit balance.",
      );
    } finally {
      setLoadingBalance(false);
    }
  };

  useEffect(() => {
    fetchBalance();
  }, []);

  const loadRazorpay = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }

      const script = document.createElement("script");

      script.src = "https://checkout.razorpay.com/v1/checkout.js";

      script.onload = () => resolve(true);

      script.onerror = () => resolve(false);

      document.body.appendChild(script);
    });
  };

  const handleBuyCredits = async (selectedPackage) => {
    try {
      setProcessingPackage(selectedPackage.key);
      setError("");
      setSuccess("");

      // Load Razorpay Checkout
      const razorpayLoaded = await loadRazorpay();

      if (!razorpayLoaded) {
        throw new Error("Unable to load Razorpay Checkout.");
      }

      // Create order on our backend
      const response = await api.post("/credits/orders", {
        packageKey: selectedPackage.key,
      });

      const order = response.data?.data;

      if (!order?.razorpay?.orderId) {
        throw new Error("Invalid payment order response.");
      }

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,

        amount: order.razorpay.amount,

        currency: order.razorpay.currency,

        name: "Adora",

        description: `${order.credits} Adora Credits`,

        image:
          "https://res.cloudinary.com/dwpbdfr62/image/upload/v1787896666/Adora.png",

        order_id: order.razorpay.orderId,

        prefill: {
          email: user?.email || "",
        },

        theme: {
          color: "#ffffff",
        },

        handler: async function (paymentResponse) {
          try {
            setError("");

            const verifyResponse = await api.post("/credits/orders/verify", {
              razorpay_order_id: paymentResponse.razorpay_order_id,

              razorpay_payment_id: paymentResponse.razorpay_payment_id,

              razorpay_signature: paymentResponse.razorpay_signature,
            });

            const result = verifyResponse.data?.data;

            setBalance(result?.currentBalance ?? balance + order.credits);

            setSuccess(`${order.credits} credits added successfully!`);

            await fetchBalance();
          } catch (error) {
            console.error("Payment verification error:", error);

            setError(
              error.response?.data?.message ||
                "Payment completed but verification failed. Please contact support.",
            );
          } finally {
            setProcessingPackage(null);
          }
        },

        modal: {
          ondismiss: function () {
            setProcessingPackage(null);
          },
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", function (response) {
        console.error("Razorpay payment failed:", response.error);

        setError(
          response.error?.description || "Payment failed. Please try again.",
        );

        setProcessingPackage(null);
      });

      razorpay.open();
    } catch (error) {
      console.error("Create payment error:", error);

      setError(
        error.response?.data?.message ||
          error.message ||
          "Unable to start payment.",
      );

      setProcessingPackage(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-white">
      <main className="mx-auto max-w-6xl px-6 py-10">
        {/* Heading */}
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
            Adora Wallet
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Buy Credits
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-zinc-400">
            Use credits to promote your ads and get more visibility.
          </p>
        </div>

        {/* Balance */}
        <div className="mx-auto mt-8 max-w-md rounded-2xl border border-white/10 bg-[#111114] p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-zinc-500">Current balance</p>

              <div className="mt-2 flex items-center gap-2">
                <Coins size={22} />

                {loadingBalance ? (
                  <Loader2 size={24} className="animate-spin text-zinc-500" />
                ) : (
                  <span className="text-3xl font-bold">{balance}</span>
                )}

                <span className="text-zinc-500">credits</span>
              </div>
            </div>

            <button
              onClick={fetchBalance}
              disabled={loadingBalance}
              className="rounded-lg border border-white/10 p-2.5 text-zinc-400 transition hover:bg-white/5 hover:text-white disabled:opacity-50"
            >
              <RefreshCw size={17} />
            </button>
          </div>
        </div>

        {/* Messages */}
        {error && (
          <div className="mx-auto mt-6 max-w-3xl rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {error}
          </div>
        )}

        {success && (
          <div className="mx-auto mt-6 flex max-w-3xl items-center gap-2 rounded-xl border border-green-500/20 bg-green-500/10 px-4 py-3 text-sm text-green-300">
            <Check size={17} />
            {success}
          </div>
        )}

        {/* Packages */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {packages.map((pkg) => {
            const processing = processingPackage === pkg.key;

            return (
              <div
                key={pkg.key}
                className={`relative rounded-2xl border bg-[#111114] p-6 transition ${
                  pkg.popular ? "border-white/30" : "border-white/10"
                }`}
              >
                {pkg.popular && (
                  <span className="absolute right-4 top-4 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-black">
                    Popular
                  </span>
                )}

                <p className="text-sm font-medium uppercase tracking-wider text-zinc-500">
                  {pkg.label}
                </p>

                <div className="mt-5 flex items-end gap-2">
                  <span className="text-4xl font-bold">{pkg.credits}</span>

                  <span className="mb-1 text-sm text-zinc-500">credits</span>
                </div>

                <div className="mt-2 text-2xl font-semibold">₹{pkg.amount}</div>

                <p className="mt-2 text-xs text-zinc-500">
                  ₹{(pkg.amount / pkg.credits).toFixed(2)} per credit
                </p>

                <div className="my-6 h-px bg-white/10" />

                <div className="space-y-3 text-sm text-zinc-400">
                  <div className="flex items-center gap-2">
                    <Check size={15} />
                    Instant credit delivery
                  </div>

                  <div className="flex items-center gap-2">
                    <Check size={15} />
                    Secure Razorpay checkout
                  </div>

                  <div className="flex items-center gap-2">
                    <Check size={15} />
                    Use for ad promotions
                  </div>
                </div>

                <button
                  onClick={() => handleBuyCredits(pkg)}
                  disabled={processingPackage !== null}
                  className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3 font-semibold text-black transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {processing ? (
                    <>
                      <Loader2 size={17} className="animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <CreditCard size={17} />
                      Buy Credits
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* Note */}
        <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-5 text-zinc-600">
          Payments are processed securely through Razorpay. Your credits are
          added only after the payment is successfully verified by the Adora
          server.
        </p>
      </main>
    </div>
  );
};

export default Credits;
