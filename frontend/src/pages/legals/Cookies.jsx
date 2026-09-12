import SEO from "../../components/SEO.jsx";

const Cookies = () => {
  return (
    <div className="min-h-screen bg-[#09090b] text-white">
      <SEO
        title="Cookie Policy"
        description="Learn how Adora India uses cookies and similar technologies."
        noIndex
      />

      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
            Legal
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Cookie Policy
          </h1>
          <p className="mt-3 text-sm text-zinc-500">
            Last updated: September 2026
          </p>
        </div>

        <div className="space-y-8 text-sm leading-7 text-zinc-400">
          <section>
            <h2 className="text-lg font-semibold text-white">
              1. What are cookies?
            </h2>
            <p className="mt-2">
              Cookies and similar technologies are small pieces of information
              used by websites to remember settings, support functionality and
              understand how services are used.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">
              2. How Adora uses them
            </h2>
            <p className="mt-2">
              We may use necessary technologies for authentication, security,
              preferences and core functionality. Third-party services used by
              the platform may also use their own technologies as described by
              their respective policies.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">
              3. Authentication storage
            </h2>
            <p className="mt-2">
              The current web application may use browser storage for
              authentication state. Browser storage can be cleared from your
              browser settings, which may sign you out.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">
              4. Managing cookies
            </h2>
            <p className="mt-2">
              Most browsers allow you to block or remove cookies and website
              storage. Blocking necessary technologies may affect features such
              as login or payment flows.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">5. Updates</h2>
            <p className="mt-2">
              We may update this policy as technologies or platform practices
              change.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Cookies;
