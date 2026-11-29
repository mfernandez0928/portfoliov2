import { Icon } from "../components/Icon.tsx";
import { content } from "../content/index.ts";
import { bookingHref, bookingIsExternal } from "../lib/links.ts";

export function EndCta() {
  const { contact } = content;
  return (
    <div className="end" id="contact">
      <div>
        <h2>{contact.ctaTitle}</h2>
        <p>{contact.ctaText}</p>
      </div>
      <a
        className="btn pri"
        href={bookingHref}
        {...(bookingIsExternal ? { target: "_blank", rel: "noopener" } : {})}
      >
        <Icon name="cal" />
        {contact.bookLabel}
      </a>
      <img
        className="chibi chibi-e"
        src="/chibi/celebrate.webp"
        alt=""
        height={178}
        width={126}
        loading="lazy"
      />
    </div>
  );
}
