const AdDescription = ({ description }) => {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <h2 className="text-base font-semibold text-white">Description</h2>

      <p className="mt-3 whitespace-pre-line text-sm leading-7 text-white/55">
        {description || "No description available."}
      </p>
    </section>
  );
};

export default AdDescription;
