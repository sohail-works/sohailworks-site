"use client";

// Local conversion signal only. No personal fields, form values,
// query strings or external requests.
const SERVICE_BY_PATH = {
  "/": "general",
  "/guides/woocommerce-website-development": "woocommerce",
  "/wordpress-development-services": "wordpress",
  "/gohighlevel-expert": "gohighlevel",
  "/crm-consultant": "crm",
  "/web-app-development-services": "nextjs",
  "/blog/shopify-vs-wordpress": "woocommerce",
  "/guides/gohighlevel-vs-jobber": "gohighlevel",
  "/blog/ai-receptionist-for-small-business": "gohighlevel",
  "/guides/next-js-vs-react": "nextjs",
};

const BOOKING_URL = "https://cal.com/sohail-qeijwg/book-a-call";
const WHATSAPP_URL = "https://wa.me/447512281222";

const EVENT_BY_KIND = {
  quote: "quote_click",
  call: "booking_click",
  booking: "booking_click",
  whatsapp: "whatsapp_click",
};

export function signal(name, path, placement, service) {
  if (typeof window === "undefined") return;
  const pagePath = path || window.location.pathname;
  window.dispatchEvent(
    new CustomEvent("sohailworks:conversion", {
      detail: {
        event: name,
        page_path: pagePath,
        service: service || SERVICE_BY_PATH[pagePath] || "general",
        placement,
      },
    })
  );
}

export function LeadLink({
  path,
  placement = "intro",
  kind = "quote",
  label,
  children,
  href,
  className,
  target,
  rel,
  ariaLabel,
}) {
  const fallbackHref =
    kind === "call" || kind === "booking"
      ? BOOKING_URL
      : kind === "whatsapp"
        ? WHATSAPP_URL
        : "/#contact";
  const defaultClassName =
    kind === "call" || kind === "booking"
      ? "inline-block rounded-full bg-[#6E73BE] px-5 py-3 font-medium text-white transition-colors hover:bg-[#F97316]"
      : "inline-block rounded-full bg-[#F97316] px-5 py-3 font-medium text-white transition-colors hover:bg-[#6E73BE]";

  return (
    <a
      href={href || fallbackHref}
      target={target}
      rel={rel}
      aria-label={ariaLabel}
      onClick={() => signal(EVENT_BY_KIND[kind] || "quote_click", path, placement)}
      className={className || defaultClassName}
    >
      {children || label}
    </a>
  );
}

export default LeadLink;
