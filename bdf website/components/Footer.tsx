import { mediaContact } from "@/lib/content";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <strong>Media contact</strong>
        <span className="footer__sep" aria-hidden>|</span>
        <span>{mediaContact.agency}</span>
        <span className="footer__sep" aria-hidden>|</span>
        <a href={`mailto:${mediaContact.email}`}>{mediaContact.email}</a>
        <span className="footer__sep" aria-hidden>|</span>
        <a href={`tel:${mediaContact.phone.replace(/\s/g, "")}`}>{mediaContact.phone}</a>
      </div>
    </footer>
  );
}
