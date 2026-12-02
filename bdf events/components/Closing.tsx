import { CONTACT } from "@/lib/content";

export default function Closing() {
  return (
    <>
      <div className="close">
        <div className="wrap">
          <div>
            <h2>Same room. Same look. Every time.</h2>
            <div className="rule" />
            <p>When an event is confirmed, send us the brief and we take it from there. Questions on this protocol go to the VIPMINDS team.</p>
          </div>
          <div className="contact">
            <small>Contact</small>
            <div>
              {CONTACT.company}
              <br />
              {CONTACT.role}
              <br />
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              <br />
              {CONTACT.phone}
            </div>
          </div>
        </div>
      </div>
      <footer>
        <div className="wrap">
          <span className="wm">
            VIP<span style={{ color: "#8E9DAB" }}>MINDS</span>
          </span>
          <span>VIPMINDS × Beirut Duty Free · Event Kit v1</span>
        </div>
      </footer>
    </>
  );
}
