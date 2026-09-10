import { Mail, Phone } from "lucide-react";

const AdContact = ({ contact = {} }) => {
  const { phone, email } = contact;

  if (!phone && !email) {
    return null;
  }

  return (
    <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <h2 className="text-base font-semibold text-white">Contact</h2>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {phone && (
          <a
            href={`tel:${phone}`}
            className="flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-black transition hover:bg-zinc-200"
          >
            <Phone size={18} />
            {phone}
          </a>
        )}

        {email && (
          <a
            href={`mailto:${email}`}
            className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            <Mail size={18} />
            Email
          </a>
        )}
      </div>
    </section>
  );
};

export default AdContact;
