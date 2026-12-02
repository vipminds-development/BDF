import HeroMeta from "./HeroMeta";

const svgFont = { fontFamily: "var(--fh)" };

export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="wrap">
        <div>
          <p className="kicker">Beirut Duty Free · Events protocol</p>
          <h1>
            Event
            <br />
            Kit
          </h1>
          <p className="sub">
            The standard set-up for every signing, ceremony, partnership announcement or press moment at BDF. Same room, same look, every
            time.
          </p>
          <HeroMeta />
        </div>
        <div className="stage" aria-hidden="true">
          {/* signing table illustration: backdrop, three flags, table */}
          <svg viewBox="0 0 520 300" fill="none">
            <rect x="90" y="40" width="340" height="150" fill="#2D3B4B" />
            <rect x="90" y="40" width="340" height="150" stroke="#3A4B5E" strokeWidth="2" />
            <text x="260" y="95" textAnchor="middle" style={svgFont} fontWeight="700" fontSize="20" fill="#FFFFFF" letterSpacing="2">
              BEIRUT DUTY FREE
            </text>
            <text x="260" y="118" textAnchor="middle" style={svgFont} fontWeight="600" fontSize="10" fill="#8E9DAB" letterSpacing="3">
              ×  PARTNER
            </text>
            <text x="260" y="150" textAnchor="middle" style={svgFont} fontSize="11" fill="#59F6B5" letterSpacing="2">
              EVENT TITLE · DATE
            </text>
            {/* flags */}
            <g stroke="#8E9DAB" strokeWidth="3">
              <line x1="60" y1="60" x2="60" y2="230" />
              <line x1="260" y1="20" x2="260" y2="40" />
              <line x1="460" y1="60" x2="460" y2="230" />
            </g>
            <path d="M60 60 L104 78 L60 96 Z" fill="#2D3B4B" stroke="#8E9DAB" strokeWidth="2" />
            <path d="M460 60 L504 78 L460 96 Z" fill="#FF7860" />
            {/* table */}
            <rect x="120" y="200" width="280" height="14" rx="2" fill="#2D3B4B" />
            <rect x="120" y="214" width="280" height="60" fill="#22303E" />
            <rect x="150" y="190" width="70" height="10" rx="1" fill="#F1F4F6" />
            <rect x="300" y="190" width="70" height="10" rx="1" fill="#F1F4F6" />
            <rect x="235" y="186" width="50" height="14" rx="1" fill="#FF7860" />
            <line x1="90" y1="274" x2="430" y2="274" stroke="#3A4B5E" strokeWidth="2" />
          </svg>
        </div>
      </div>
      <div className="band">
        <div className="wrap">
          <span className="wm">
            VIP<span>MINDS</span>
          </span>
          <span className="cities">Beirut · Las Vegas · Beverly Hills</span>
        </div>
      </div>
    </header>
  );
}
