import { FaWhatsapp, FaTelegramPlane } from "react-icons/fa";
import { Phone } from "lucide-react";

const ARATTAI_LOGO = "https://static.cdnlogo.com/logos/a/81/arattai.svg";

const formatIndianPhone = (phone) => {
  const digits = String(phone || "").replace(/\D/g, "");

  if (!digits) {
    return "";
  }

  // Already in international Indian format: 919XXXXXXXXX
  if (digits.startsWith("91") && digits.length === 12) {
    return `+${digits}`;
  }

  // Indian 10-digit mobile number
  if (digits.length === 10) {
    return `+91${digits}`;
  }

  // Fallback for numbers from other formats
  return `+${digits}`;
};

const formatWhatsappNumber = (phone) => {
  const digits = String(phone || "").replace(/\D/g, "");

  if (!digits) {
    return "";
  }

  // Already includes India country code
  if (digits.startsWith("91") && digits.length === 12) {
    return digits;
  }

  // Indian 10-digit number
  if (digits.length === 10) {
    return `91${digits}`;
  }

  return digits;
};

const AdContact = ({
  contact = {},
  adTitle = "your listing",
  variant = "default",
}) => {
  const message = `Hi, I saw your ad on Adora. I'm interested in "${adTitle}".`;
  const encodedMessage = encodeURIComponent(message);

  const cleanPhone = (contact.phone || "").replace(/\D/g, "");
  const cleanWhatsapp = (contact.whatsapp || "").replace(/\D/g, "");

  const phoneHref = formatIndianPhone(contact.phone);
  const whatsappNumber = formatWhatsappNumber(contact.whatsapp);

  const telegramUsername = (contact.telegram || "")
    .replace(/^@/, "")
    .trim();

  const arattaiUsername = (contact.arattai || "")
    .replace(/^@/, "")
    .trim();

  const contacts = [];

  if (cleanPhone && phoneHref) {
    contacts.push({
      key: "phone",
      label: "Call",
      value: contact.phone,
      href: `tel:${phoneHref}`,
      icon: Phone,
      iconClass: "text-zinc-300",
    });
  }

  if (cleanWhatsapp && whatsappNumber) {
    contacts.push({
      key: "whatsapp",
      label: "WhatsApp",
      value: "Message",
      href: `https://wa.me/${whatsappNumber}?text=${encodedMessage}`,
      icon: FaWhatsapp,
      iconClass: "text-[#25D366]",
    });
  }

  if (telegramUsername) {
    contacts.push({
      key: "telegram",
      label: "Telegram",
      value: `@${telegramUsername}`,
      href: `https://t.me/${telegramUsername}`,
      icon: FaTelegramPlane,
      iconClass: "text-[#229ED9]",
    });
  }

  if (arattaiUsername) {
    contacts.push({
      key: "arattai",
      label: "Arattai",
      value: `@${arattaiUsername}`,
      href: `https://aratt.ai/message/@${arattaiUsername}`,
      isArattai: true,
    });
  }

  if (!contacts.length) {
    if (variant === "horizontal") {
      return null;
    }

    return (
      <div className="rounded-2xl border border-white/10 bg-white/3 px-5 py-4 text-center text-sm text-white/40">
        No contact information available.
      </div>
    );
  }

  if (variant === "horizontal") {
    return (
      <div className="flex shrink-0 items-center gap-1.5">
        {contacts.map((contactItem) => {
          const Icon = contactItem.icon;

          return (
            <a
              key={contactItem.key}
              href={contactItem.href}
              target={contactItem.key === "phone" ? undefined : "_blank"}
              rel={
                contactItem.key === "phone"
                  ? undefined
                  : "noopener noreferrer"
              }
              title={contactItem.label}
              aria-label={contactItem.label}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/4 transition hover:border-white/20 hover:bg-white/8"
            >
              {contactItem.isArattai ? (
                <div className="h-5 w-5 overflow-hidden">
                  <img
                    src={ARATTAI_LOGO}
                    alt="Arattai"
                    className="h-5 w-auto max-w-none object-contain"
                    loading="lazy"
                  />
                </div>
              ) : (
                <Icon size={16} className={contactItem.iconClass} />
              )}
            </a>
          );
        })}
      </div>
    );
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {contacts.map((contactItem) => {
        const Icon = contactItem.icon;

        return (
          <a
            key={contactItem.key}
            href={contactItem.href}
            target={contactItem.key === "phone" ? undefined : "_blank"}
            rel={
              contactItem.key === "phone"
                ? undefined
                : "noopener noreferrer"
            }
            className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/3 px-4 py-4 transition hover:border-white/20 hover:bg-white/6"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/5">
              {contactItem.isArattai ? (
                <div className="h-6 w-6 overflow-hidden">
                  <img
                    src={ARATTAI_LOGO}
                    alt="Arattai"
                    className="h-6 w-auto max-w-none object-contain"
                    loading="lazy"
                  />
                </div>
              ) : (
                <Icon size={22} className={contactItem.iconClass} />
              )}
            </div>

            <div className="min-w-0">
              <p className="text-sm font-bold text-white">
                {contactItem.label}
              </p>

              <p className="mt-0.5 truncate text-xs text-white/40">
                {contactItem.value}
              </p>
            </div>
          </a>
        );
      })}
    </div>
  );
};

export default AdContact;

