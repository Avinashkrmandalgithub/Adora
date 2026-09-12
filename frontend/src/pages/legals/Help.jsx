import SEO from "../../components/SEO.jsx";

const Help = () => {
  const topics = [
    {
      title: "Account",
      text: "Use the login, verification and password recovery flows to manage access to your account.",
    },
    {
      title: "Listings",
      text: "Create, edit and manage your listings from the protected account area. Make sure listing information is accurate.",
    },
    {
      title: "Credits",
      text: "Credits can be purchased through the available packages and are added after successful payment verification.",
    },
    {
      title: "Promotion",
      text: "Promotion features use credits according to the package or promotion option shown to you.",
    },
    {
      title: "Safety",
      text: "Do not share passwords, OTPs or payment credentials. Report suspicious, fraudulent or prohibited activity.",
    },
    {
      title: "Technical issues",
      text: "If a feature is not working, refresh the page, check your connection and contact support with the relevant details.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#09090b] text-white">
      <SEO
        title="Help Center"
        description="Find help with Adora India accounts, listings, credits, promotions and safety."
        noIndex
      />

      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:py-16">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
            Support
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Help Center
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-400">
            Quick answers for the most common Adora account and marketplace
            questions.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((topic) => (
            <section
              key={topic.title}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
            >
              <h2 className="font-semibold text-white">{topic.title}</h2>
              <p className="mt-2 text-sm leading-6 text-zinc-500">
                {topic.text}
              </p>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Help;
