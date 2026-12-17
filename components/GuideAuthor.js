// ─── Guide author ───
export default function GuideAuthor({ updated }) {
  return (
    <div className="mt-5 flex items-center gap-3">
      <img
        src="/images/profile.webp"
        alt="Sohail Ashraf, GoHighLevel expert and WordPress developer"
        width="44"
        height="44"
        className="h-11 w-11 rounded-full object-cover"
      />
      <p className="text-sm text-[var(--text-secondary)]">
        By{" "}
        <a href="/" className="font-medium text-[var(--text-primary)] underline">
          Sohail Ashraf
        </a>{" "}
        · GoHighLevel Expert, WordPress &amp; Next.js Developer · 5+ years,
        100+ orders
        {updated ? (
          <>
            {" "}· Last updated{" "}
            <time dateTime={updated}>
              {new Date(updated + "T00:00:00Z").toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
                timeZone: "UTC",
              })}
            </time>
          </>
        ) : null}
      </p>
    </div>
  );
}
