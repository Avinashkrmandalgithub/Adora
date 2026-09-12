import { Mail, MessageSquare } from "lucide-react";
import SEO from "../../components/SEO.jsx";

const Contact = () => {
  return (
    <div className="min-h-screen bg-[#09090b] text-white">
      <SEO
        title="Contact Us"
        description="Contact Adora India for account, listing, payment or safety support."
        noIndex
      />

      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
            Support
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Contact Us
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-400">
            Need help with your account, listing, credits, payment or a safety
            concern? Contact the appropriate support channel below.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <a
            href="mailto:support@adora.in"
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-white/20 hover:bg-white/[0.05]"
          >
            <Mail size={22} className="text-zinc-300" />
            <h2 className="mt-4 font-semibold text-white">Support Email</h2>
            <p className="mt-2 text-sm text-zinc-500">support@adora.in</p>
          </a>

          <a
            href="mailto:safety@adora.in"
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-white/20 hover:bg-white/[0.05]"
          >
            <MessageSquare size={22} className="text-zinc-300" />
            <h2 className="mt-4 font-semibold text-white">Safety & Reports</h2>
            <p className="mt-2 text-sm text-zinc-500">safety@adora.in</p>
          </a>
        </div>

        <div className="mt-8 rounded-2xl border border-white/10 bg-[#111114] p-6 text-sm leading-6 text-zinc-400">
          <h2 className="font-semibold text-white">When contacting support</h2>
          <p className="mt-2">
            Include the relevant listing ID, account email and a clear
            description of the issue when appropriate. Never send passwords,
            OTPs or payment credentials.
          </p>
        </div>
      </main>
    </div>
  );
};

export default Contact;
