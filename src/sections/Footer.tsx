import { content } from "../content/index.ts";
import { FERRULEOPS_LABEL, FERRULEOPS_URL } from "../content/site.ts";

export function Footer() {
  const { contact } = content;
  return (
    <footer>
      <span>{contact.copyright}</span>
      <span>
        {contact.footerLine}{" "}
        <a href={FERRULEOPS_URL} target="_blank" rel="noopener">
          {FERRULEOPS_LABEL}
        </a>
      </span>
    </footer>
  );
}
