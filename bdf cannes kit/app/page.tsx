import Image from "next/image";
import BrandList from "@/components/BrandList";
import CopyDetails from "@/components/CopyDetails";
import { Icon, IconSprite, type IconName } from "@/components/Icons";
import { ToastProvider } from "@/components/Toast";
import { FOLLOW_UP_MAIL, MEETING_NOTE, PRESS_PITCH } from "@/lib/texts";

const NAVY = "#28387F";

const NAV = [
  ["week", "Week"],
  ["offer", "Offer"],
  ["brands", "Brands"],
  ["meetings", "Meetings"],
  ["content", "Content"],
  ["press", "Press"],
  ["after", "After"],
];

const WEEK = [
  ["Sun 27", "Registration. Opening cocktail, Carlton Beach, 19:00"],
  ["Mon 28", "Conference 09:00. Exhibition opens 12:00"],
  ["Tue 29", "Exhibition. One to one meetings from 14:00"],
  ["Wed 30", "Exhibition. Workshops on fashion and traveller data"],
  ["Thu 1", "Exhibition until 17:00"],
];

const OFFERS: { icon: IconName; when: string; title: string; body: string }[] = [
  { icon: "tree", when: "13 to 23 December", title: "Christmas at the airport", body: "The whole airport decorated. Live activation in Arrivals, tunnel in Departures, one filmed evening." },
  { icon: "star", when: "Reveal 12 to 23 October", title: "Wish You Were Here", body: "Travellers tell us what they wish was at the airport. Brands that give Beirut a first or an exclusive become a wish granted." },
  { icon: "book", when: "From Christmas", title: "The BDF booklet", body: "A5, in every shopping bag. Full page, double page, covers." },
  { icon: "phone", when: "This season", title: "The loyalty app", body: "Member prices, launch offers, top tier rewards, notifications." },
  { icon: "cam", when: "Ongoing", title: "Travel Stories", body: "Creators film at BDF for vouchers. First one: 1.3M on Instagram, 3.3M on TikTok." },
  { icon: "screen", when: "Ongoing", title: "Screens and social", body: "In-store screens, airport network, BDF channels." },
];

const QUESTIONS = [
  ["Christmas.", "Would you like to be part of it?"],
  ["Exclusive.", "Anything Beirut could have first, for October?"],
  ["Booklet.", "Would you want a page?"],
  ["App.", "A member offer for the launch?"],
  ["A name.", "Who looks after Middle East marketing?"],
];

const MEETING_STEPS = [
  ["One photo", "with the brand team"],
  ["One clip", "10 seconds of the new product"],
  ["Their press kit", "or the QR on the stand"],
];

const POSTS = [
  ["Sat 26", "Team at Beirut airport. Next stop Cannes."],
  ["Daily", "Stories from your photos and clips."],
  ["Tue 29", "Carousel: which of these should land in Beirut?"],
  ["Thu 1", "Recap reel of the week."],
  ["12 Oct", "Reveal posts, one per confirmed exclusive."],
];

const AFTER_STEPS = [
  ["Next morning", "Thank you and recap"],
  ["Within a week", "Proposal and a call"],
  ["Mid-October", "Closing the Christmas list"],
];

const WHATSAPP_HREF = `https://wa.me/9613373882?text=${encodeURIComponent(MEETING_NOTE)}`;

function SectionHead({ icon, title, sub }: { icon: IconName; title: string; sub?: string }) {
  return (
    <div className="sh">
      <div className="ic">
        <Icon name={icon} size={20} color={NAVY} />
      </div>
      <div>
        <h2>{title}</h2>
        {sub && <p>{sub}</p>}
      </div>
    </div>
  );
}

function Days({ rows }: { rows: string[][] }) {
  return (
    <div className="card">
      {rows.map(([day, text]) => (
        <div className="day" key={day}>
          <b>{day}</b>
          <span>{text}</span>
        </div>
      ))}
    </div>
  );
}

function Steps({ rows }: { rows: string[][] }) {
  return (
    <div className="steps">
      {rows.map(([title, text], i) => (
        <div className="step" key={title}>
          <div className="n">{i + 1}</div>
          <b>{title}</b>
          <span>{text}</span>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <ToastProvider>
      <IconSprite />

      <div className="phone">
        <header>
          <div className="logo">
            <Image src="/bdf-logo.png" alt="Beirut Duty Free, operated by PAC" width={1400} height={391} priority />
            <div className="sig">Between home and away</div>
          </div>
          <h1>Cannes Kit 2026</h1>
          <p className="sub">A companion for the BDF team at TFWA, from VIPMINDS.</p>
          <div className="route">
            <div>
              <div className="code">BEY</div>
              <div className="city">Beirut</div>
            </div>
            <div className="mid">
              <Icon name="plane" size={22} color="#FFCD0D" />
              27 Sept to 1 Oct
            </div>
            <div style={{ textAlign: "right" }}>
              <div className="code">CEQ</div>
              <div className="city">Cannes</div>
            </div>
          </div>
        </header>

        <nav aria-label="Sections">
          <div className="row">
            {NAV.map(([id, label]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </div>
        </nav>

        <section id="week">
          <SectionHead icon="cal" title="The week" />
          <Days rows={WEEK} />
          <p className="muted">Pre-registration is closed; on-site registration is at the Gare Maritime.</p>
        </section>

        <section id="offer">
          <SectionHead icon="gift" title="What BDF can offer brands" sub="Six ways to be part of the season. Rates are yours." />
          {OFFERS.map((o) => (
            <div className="card row" key={o.title}>
              <div className="ic">
                <Icon name={o.icon} size={22} color={NAVY} />
              </div>
              <div>
                <div className="when">{o.when}</div>
                <h3>{o.title}</h3>
                <p className="muted">{o.body}</p>
              </div>
            </div>
          ))}
        </section>

        <section id="brands">
          <SectionHead icon="list" title="Our wish list" sub="Grouped by stand. Tap a name for the ask. Tick when seen." />
          <BrandList />
        </section>

        <section id="meetings">
          <SectionHead icon="chat" title="If there is a minute" sub="Five questions that help us build the season." />
          <div className="card hl">
            <ol>
              {QUESTIONS.map(([lead, q]) => (
                <li key={lead}>
                  <b>{lead}</b> {q}
                </li>
              ))}
            </ol>
            <p className="muted" style={{ marginTop: 12 }}>
              A yes in principle and a name is enough. We take it from there.
            </p>
          </div>
          <Steps rows={MEETING_STEPS} />
          <a className="btn" href={WHATSAPP_HREF} target="_blank" rel="noopener">
            Send the meeting note on WhatsApp
          </a>
          <CopyDetails summary="The note, to copy" text={MEETING_NOTE} style={{ marginTop: 10 }} />
        </section>

        <section id="content">
          <SectionHead icon="cam" title="What we post" sub="From what you send. Nothing about a brand without its OK." />
          <Days rows={POSTS} />
        </section>

        <section id="press">
          <SectionHead icon="mic" title="Press, if you like" sub="Two short interviews for management. We arrange it once you say yes." />
          <div className="card">
            <ul>
              <li>Christmas across a whole airport</li>
              <li>Wish You Were Here: travellers shaping the shelf</li>
              <li>A new loyalty app for frequent flyers</li>
            </ul>
          </div>
          <CopyDetails summary="The pitch we would send" text={PRESS_PITCH} />
        </section>

        <section id="after">
          <SectionHead icon="mail" title="After Cannes" sub="We write, you review and send." />
          <Steps rows={AFTER_STEPS} />
          <CopyDetails summary="Mail 1, for reference" text={FOLLOW_UP_MAIL} style={{ marginTop: 10 }} />
          <div className="card">
            <h3>From you, before the 27th</h3>
            <ul style={{ marginTop: 6 }}>
              <li>Who is going</li>
              <li>The supplier list</li>
              <li>Yes or no on press</li>
            </ul>
          </div>
        </section>

        <footer>
          <b>VIPMINDS US LLC</b>, agency of record for Beirut Duty Free
          <br />
          <a href="mailto:norka@vipmindslb.com">norka@vipmindslb.com</a> · +961 3 373882
        </footer>
      </div>
    </ToastProvider>
  );
}
