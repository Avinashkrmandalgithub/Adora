import SEO from "../../components/SEO.jsx";

const Terms = () => {
  return (
    <div className="min-h-screen bg-[#09090b] text-white">
      <SEO
        title="Terms & Conditions"
        description="Read the terms and conditions governing use of Adora India."
        noIndex
      />

      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
            Legal
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Terms & Conditions
          </h1>
          <p className="mt-3 text-sm text-zinc-500">
            Last updated: September 2026
          </p>
        </div>

        <div className="space-y-8 text-sm leading-7 text-zinc-400">
          <section>
            <h2 className="text-lg font-semibold text-white">1. Acceptance</h2>
            <p className="mt-2">
              By accessing or using Adora, you agree to these Terms &
              Conditions. If you do not agree, do not use the platform.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">2. Eligibility</h2>
            <p className="mt-2">
              You must be legally permitted to use the service in your
              jurisdiction. You are responsible for providing accurate account
              information and keeping your credentials secure.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">3. Listings</h2>
            <p className="mt-2">
              Users are responsible for the accuracy, legality and ownership of
              content they publish. Do not publish misleading, fraudulent,
              unlawful, abusive, infringing or otherwise prohibited content.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">
              4. Prohibited use
            </h2>
            <p className="mt-2">
              Adora may remove content, restrict accounts or suspend access
              where activity violates these terms, applicable law, safety
              requirements or platform rules.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">
              5. Payments and credits
            </h2>
            <p className="mt-2">
              Credit purchases and promotional features are subject to the
              package terms displayed at checkout. Credits are added only after
              successful server-side payment verification.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">
              6. Availability
            </h2>
            <p className="mt-2">
              We may modify, suspend or discontinue parts of the service when
              necessary for maintenance, security, legal compliance or other
              operational reasons.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">
              7. Limitation of responsibility
            </h2>
            <p className="mt-2">
              Adora provides a platform for listings and communication. Users
              are responsible for their own interactions, transactions and
              decisions. Verify information independently before taking action.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">
              8. Changes to these terms
            </h2>
            <p className="mt-2">
              We may update these terms from time to time. Continued use after
              an update means you accept the revised terms.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">9. Contact</h2>
            <p className="mt-2">
              For questions about these terms, use the Contact page on Adora.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Terms;
