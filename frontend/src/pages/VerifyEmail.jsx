import { useEffect, useState } from "react";
import { CheckCircle2, XCircle, Loader2, ArrowRight } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import api from "../services/api";

const VerifyEmail = () => {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState("loading");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const token = searchParams.get("token");

    if (!token) {
      setStatus("error");
      setMessage("Invalid or missing verification token.");
      return;
    }

    const verifyEmail = async () => {
      try {
        const response = await api.get(`/auth/verify-email?token=${token}`);

        setStatus("success");
        setMessage(
          response.data?.message ||
            "Your email has been verified successfully.",
        );
      } catch (error) {
        setStatus("error");
        setMessage(
          error.response?.data?.message ||
            "This verification link is invalid or has expired.",
        );
      }
    };

    verifyEmail();
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-[#09090b] flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/[0.04] p-8 text-center shadow-2xl">
        {status === "loading" && (
          <>
            <Loader2 className="mx-auto mb-5 h-12 w-12 animate-spin text-violet-500" />

            <h1 className="text-2xl font-bold text-white">
              Verifying your email
            </h1>

            <p className="mt-3 text-sm text-zinc-400">
              Please wait while we verify your email address.
            </p>
          </>
        )}

        {status === "success" && (
          <>
            <CheckCircle2 className="mx-auto mb-5 h-14 w-14 text-emerald-500" />

            <h1 className="text-2xl font-bold text-white">Email Verified</h1>

            <p className="mt-3 text-sm leading-6 text-zinc-400">{message}</p>

            <Link
              to="/login"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-500"
            >
              Continue to Login
              <ArrowRight size={17} />
            </Link>
          </>
        )}

        {status === "error" && (
          <>
            <XCircle className="mx-auto mb-5 h-14 w-14 text-red-500" />

            <h1 className="text-2xl font-bold text-white">
              Verification Failed
            </h1>

            <p className="mt-3 text-sm leading-6 text-zinc-400">{message}</p>

            <Link
              to="/login"
              className="mt-7 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Back to Login
            </Link>
          </>
        )}
      </div>
    </div>
  );
};

export default VerifyEmail;
