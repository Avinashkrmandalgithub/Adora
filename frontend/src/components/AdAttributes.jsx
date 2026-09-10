const AdAttributes = ({ attributes = [] }) => {
  const visibleAttributes = attributes.filter(
    (item) =>
      item?.value !== undefined && item?.value !== null && item.value !== "",
  );

  if (!visibleAttributes.length) {
    return null;
  }

  return (
    <section className="rounded-2xl border border-white/10 bg-white/3 p-5">
      <h2 className="text-base font-semibold text-white">Details</h2>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-2">
        {visibleAttributes.map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-white/10 bg-black/10 p-3"
          >
            <p className="text-[11px] uppercase tracking-wide text-white/30">
              {item.label}
            </p>

            <p className="mt-1 text-sm font-medium text-white/80">
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AdAttributes;
