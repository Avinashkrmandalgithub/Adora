import { ShieldCheck } from "lucide-react";
import SEO from "../../components/SEO.jsx";

const Security = () => {
  return (
    <div className="min-h-screen bg-[#09090b] text-white">
      <SEO
        title="Security Guidelines"
        description="Security and account safety guidelines for Adora India users."
        noIndex
      />

      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <div className="mb-10">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
            <ShieldCheck size={22} />
          </div>

          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
            Safety
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Security Guidelines
          </h1>
        </div>

        <div className="space-y-8 text-sm leading-7 text-zinc-400">
          <section>
            <h2 className="text-lg font-semibold text-white">
              Protect your account
            </h2>
            <p className="mt-2">
              Use a strong, unique password and never share your password,
              verification code, OTP or access token with another person.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">
              Protect your payments
            </h2>
            <p className="mt-2">
              Adora will not ask you to reveal payment passwords, card PINs or
              OTPs. Complete payments only through the official checkout flow.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">
              Watch for scams
            </h2>
            <p className="mt-2">
              Be cautious of requests for advance payments, impersonation,
              suspicious links, fake support accounts or requests to move a
              transaction outside the expected platform flow.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">
              Report suspicious activity
            </h2>
            <p className="mt-2">
              If you encounter suspected fraud, account compromise or prohibited
              activity, report it through the available reporting or support
              channels.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">
              Responsible disclosure
            </h2>
            <p className="mt-2">
              If you discover a genuine security vulnerability, contact the
              security/support team with enough technical detail to reproduce
              the issue. Do not attempt to access another user's account or
              data.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Security;
