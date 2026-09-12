import SEO from "../../components/SEO.jsx";

const Privacy = () => {
  return (
    <div className="min-h-screen bg-[#09090b] text-white">
      <SEO
        title="Privacy Policy"
        description="Learn how Adora India handles account, listing and usage information."
        noIndex
      />

      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
            Legal
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-zinc-500">
            Last updated: September 2026
          </p>
        </div>

        <div className="space-y-8 text-sm leading-7 text-zinc-400">
          <section>
            <h2 className="text-lg font-semibold text-white">
              1. Information we collect
            </h2>
            <p className="mt-2">
              Depending on how you use Adora, we may process account details,
              listing information, uploaded images, contact details, payment and
              credit information, and technical information required to operate
              and secure the service.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">
              2. How information is used
            </h2>
            <p className="mt-2">
              Information may be used to provide the service, authenticate
              accounts, publish listings, process payments, provide support,
              prevent abuse and fraud, maintain security, and improve the
              platform.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">
              3. Public listings
            </h2>
            <p className="mt-2">
              Information that you intentionally include in a public listing may
              be visible to other users. Do not publish information that you do
              not want to make public.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">
              4. Service providers
            </h2>
            <p className="mt-2">
              We may use trusted infrastructure and service providers to provide
              hosting, image storage, authentication, email delivery, payment
              processing and security functionality.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">5. Security</h2>
            <p className="mt-2">
              We use reasonable technical and organizational measures to protect
              information. No internet service can guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">
              6. Retention and deletion
            </h2>
            <p className="mt-2">
              Information is retained for as long as reasonably necessary for
              the purposes described in this policy, legal obligations, dispute
              resolution and security. Contact support for applicable account or
              data requests.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">
              7. Policy updates
            </h2>
            <p className="mt-2">
              This policy may be updated when our practices or legal
              requirements change. The updated version will be published on this
              page.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Privacy;
