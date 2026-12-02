import { Document, Font, G, Line, Page, Path, Rect, StyleSheet, Svg, Text, View } from "@react-pdf/renderer";
import { EVENT_FIELDS, QTY_FIELDS, eventStart, fmtDate, fmtTime, type EventVars, type FieldId } from "@/lib/eventVars";
import { KIT_TOTAL, WHO_LABEL, ZONES, fillTemplate, type Who } from "@/lib/kit";
import { STEPS } from "@/lib/timeline";
import { AFTER_EVENT, ASSET_ROWS, BRIEF_CARDS, CONTACT, PHOTO_RULES, SHOTS } from "@/lib/content";

/* Brand palette (light theme, always, for print) */
const C = {
  ink: "#2D3B4B",
  deep: "#16212B",
  coral: "#FF7860",
  mint: "#59F6B5",
  blue: "#4FA3DC",
  grey: "#6E7C88",
  body: "#5A6875",
  surface: "#F1F4F6",
  line: "#E4EBF1",
  tint: "#FFF1ED",
  ice: "#C6D2DC",
  muted: "#8E9DAB",
  table: "#22303E",
  edge: "#3A4B5E",
  white: "#FFFFFF",
};

const WHO_BG: Record<Who, string> = { v: C.coral, b: C.ink, vb: C.blue };

let fontsRegistered = false;

export function registerPdfFonts(origin: string) {
  if (fontsRegistered) return;
  const src = (file: string) => `${origin}/fonts/${file}.ttf`;
  Font.register({
    family: "Barlow",
    fonts: [
      { src: src("barlow-400"), fontWeight: 400 },
      { src: src("barlow-600"), fontWeight: 600 },
      { src: src("barlow-700"), fontWeight: 700 },
    ],
  });
  Font.register({ family: "Barlow Condensed", fonts: [{ src: src("barlow-condensed-700"), fontWeight: 700 }] });
  Font.register({
    family: "Source Sans 3",
    fonts: [
      { src: src("source-sans-3-400"), fontWeight: 400 },
      { src: src("source-sans-3-600"), fontWeight: 600 },
    ],
  });
  Font.registerHyphenationCallback((word) => [word]);
  fontsRegistered = true;
}

const PAD = 40;

const s = StyleSheet.create({
  page: { fontFamily: "Source Sans 3", fontSize: 9.5, lineHeight: 1.45, color: C.ink, backgroundColor: C.white, paddingBottom: 34 },
  flowPage: { paddingTop: PAD, paddingHorizontal: PAD },

  /* cover */
  cover: { backgroundColor: C.deep, paddingTop: 32, paddingHorizontal: PAD, flexDirection: "row" },
  coverText: { flex: 1.25, paddingBottom: 22 },
  kicker: { fontFamily: "Barlow", fontWeight: 700, fontSize: 7.5, letterSpacing: 1.8, textTransform: "uppercase", color: C.coral, marginBottom: 8 },
  h1: { fontFamily: "Barlow Condensed", fontWeight: 700, fontSize: 64, lineHeight: 0.92, color: C.mint, textTransform: "uppercase", marginBottom: 22 },
  sub: { fontSize: 11, color: C.white, maxWidth: 270, marginBottom: 20, lineHeight: 1.45 },
  meta: { flexDirection: "row", flexWrap: "wrap" },
  metaItem: { width: "50%", marginBottom: 10, paddingRight: 10 },
  metaLabel: { fontFamily: "Barlow", fontWeight: 600, fontSize: 6.5, letterSpacing: 1.4, textTransform: "uppercase", color: C.muted, marginBottom: 2 },
  metaValue: { fontFamily: "Barlow", fontWeight: 600, fontSize: 9.5, color: C.white },
  stage: { flex: 1, justifyContent: "flex-end" },
  band: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", height: 34, paddingHorizontal: PAD, borderBottomWidth: 1, borderBottomColor: C.line },
  wm: { fontFamily: "Barlow", fontWeight: 700, fontSize: 12, letterSpacing: 0.3, color: C.ink },
  cities: { fontFamily: "Barlow", fontSize: 6.5, letterSpacing: 1.6, textTransform: "uppercase", color: C.grey },

  /* sections */
  body: { paddingHorizontal: PAD },
  section: { marginTop: 24 },
  sectionHead: { marginBottom: 12 },
  h2: { fontFamily: "Barlow", fontWeight: 700, fontSize: 17, lineHeight: 1.1, textTransform: "uppercase", color: C.ink },
  rule: { width: 28, height: 2, backgroundColor: C.coral, marginTop: 6, marginBottom: 6 },
  intro: { fontSize: 9, color: C.grey, maxWidth: 420 },
  h3Row: { flexDirection: "row", alignItems: "center", marginTop: 9, marginBottom: 3 },
  h3: { fontFamily: "Barlow", fontWeight: 700, fontSize: 7.5, letterSpacing: 1.4, textTransform: "uppercase", color: C.grey, marginRight: 8 },
  h3Line: { flex: 1, height: 1, backgroundColor: C.line },

  /* form values */
  fields: { flexDirection: "row", flexWrap: "wrap", marginHorizontal: -5 },
  field: { width: "25%", paddingHorizontal: 5, marginBottom: 8 },
  fieldWide: { width: "50%" },
  label: { fontFamily: "Barlow", fontWeight: 700, fontSize: 6.5, letterSpacing: 1.2, textTransform: "uppercase", color: C.grey, marginBottom: 3 },
  valueBox: { backgroundColor: C.surface, borderWidth: 1, borderColor: C.line, borderRadius: 2, paddingVertical: 5, paddingHorizontal: 7, fontSize: 10, color: C.ink },
  qtyGrid: { flexDirection: "row", flexWrap: "wrap", marginHorizontal: -4 },
  qty: { width: `${100 / 6}%`, paddingHorizontal: 4, marginBottom: 8 },
  qtyLabel: { height: 18, lineHeight: 1.25, letterSpacing: 0.9 },
  qtyBox: { backgroundColor: C.surface, borderWidth: 1, borderColor: C.line, borderRadius: 2, paddingVertical: 3, fontFamily: "Barlow", fontWeight: 700, fontSize: 15, color: C.coral, textAlign: "center" },

  /* checklist */
  progressRow: { flexDirection: "row", alignItems: "center", marginBottom: 2 },
  progressText: { fontFamily: "Barlow", fontSize: 8.5, color: C.grey, marginRight: 10 },
  bar: { flex: 1, height: 5, backgroundColor: C.surface, borderWidth: 1, borderColor: C.line, borderRadius: 3, overflow: "hidden" },
  barFill: { height: "100%", backgroundColor: C.coral },
  legend: { flexDirection: "row", alignItems: "center", marginLeft: 14, fontFamily: "Barlow", fontSize: 8, color: C.grey },
  legendText: { marginLeft: 4, marginRight: 9 },
  item: { flexDirection: "row", alignItems: "flex-start", borderBottomWidth: 1, borderBottomColor: C.line, paddingVertical: 3.5, paddingHorizontal: 4 },
  box: { width: 10, height: 10, borderWidth: 1.2, borderColor: C.ink, borderRadius: 1.5, marginTop: 1, marginRight: 9, alignItems: "center", justifyContent: "center" },
  boxOn: { backgroundColor: C.coral, borderColor: C.coral },
  itemText: { flex: 1, fontSize: 9, lineHeight: 1.35, color: C.body, paddingRight: 8 },
  itemDone: { color: C.muted, textDecoration: "line-through" },
  bold: { fontWeight: 600, color: C.ink },
  qv: { color: C.coral },
  who: { paddingVertical: 2, paddingHorizontal: 5, borderRadius: 1.5, marginTop: 0.5 },
  whoText: { fontFamily: "Barlow", fontWeight: 700, fontSize: 6, letterSpacing: 0.8, textTransform: "uppercase", color: C.white },

  /* tables */
  th: { flexDirection: "row", backgroundColor: C.ink },
  thCell: { fontFamily: "Barlow", fontWeight: 700, fontSize: 6.5, letterSpacing: 1.2, textTransform: "uppercase", color: C.white, paddingVertical: 7, paddingHorizontal: 8 },
  tr: { flexDirection: "row", borderBottomWidth: 1, borderBottomColor: C.line },
  trEven: { backgroundColor: C.surface },
  trEvent: { borderTopWidth: 1.5, borderTopColor: C.coral, borderBottomWidth: 1.5, borderBottomColor: C.coral },
  td: { paddingVertical: 6, paddingHorizontal: 8, fontSize: 9, color: C.body },
  tdFirst: { fontFamily: "Barlow", fontWeight: 600, color: C.ink },
  tdSmall: { fontFamily: "Barlow", fontSize: 8, color: C.grey },

  /* cards */
  cards: { flexDirection: "row", flexWrap: "wrap", marginHorizontal: -4 },
  cardCell: { paddingHorizontal: 4, marginBottom: 8 },
  card: { flexGrow: 1, backgroundColor: C.surface, borderWidth: 1, borderColor: C.line, borderRadius: 2, padding: 10 },
  cardHot: { backgroundColor: C.tint, borderColor: C.tint },
  cardN: { fontFamily: "Barlow Condensed", fontWeight: 700, fontSize: 26, lineHeight: 1, color: C.coral, marginBottom: 5 },
  cardTitle: { fontFamily: "Barlow", fontWeight: 700, fontSize: 9.5, color: C.ink, marginBottom: 3 },
  cardBody: { fontSize: 8.5, color: C.body },
  li: { flexDirection: "row", marginTop: 3 },
  bullet: { width: 3.5, height: 3.5, borderRadius: 2, backgroundColor: C.coral, marginTop: 4.5, marginRight: 6 },

  /* closing */
  close: { backgroundColor: C.ink, marginTop: 26, padding: 22, flexDirection: "row", alignItems: "center" },
  closeH: { fontFamily: "Barlow", fontWeight: 700, fontSize: 17, lineHeight: 1.1, textTransform: "uppercase", color: C.white },
  closeRule: { width: 36, height: 2.5, backgroundColor: C.mint, marginVertical: 10 },
  closeP: { fontSize: 9.5, color: C.ice },
  contact: { flex: 1, borderLeftWidth: 1, borderLeftColor: C.edge, paddingLeft: 18, marginLeft: 22 },
  contactLine: { fontFamily: "Barlow", fontSize: 9.5, color: C.white, lineHeight: 1.6 },
});

function Wordmark() {
  return (
    <Text style={s.wm}>
      VIP<Text style={{ color: C.grey }}>MINDS</Text>
    </Text>
  );
}

function SectionHead({ title, intro, keepWith = 130 }: { title: string; intro?: string; keepWith?: number }) {
  return (
    <View style={s.sectionHead} minPresenceAhead={keepWith}>
      <Text style={s.h2}>{title}</Text>
      <View style={s.rule} />
      {intro ? <Text style={s.intro}>{intro}</Text> : null}
    </View>
  );
}

function SubHead({ title }: { title: string }) {
  return (
    <View style={s.h3Row} minPresenceAhead={40}>
      <Text style={s.h3}>{title}</Text>
      <View style={s.h3Line} />
    </View>
  );
}

function WhoTag({ who }: { who: Who }) {
  return (
    <View style={[s.who, { backgroundColor: WHO_BG[who] }]}>
      <Text style={s.whoText}>{WHO_LABEL[who]}</Text>
    </View>
  );
}

function Filled({ template, vars, done }: { template: string; vars: EventVars; done: boolean }) {
  return fillTemplate(template, vars).map((part, i) => (
    <Text key={i} style={part.kind === "qty" && !done ? s.qv : {}}>
      {part.value}
    </Text>
  ));
}

function Stage() {
  const font = { fontFamily: "Barlow", fontWeight: 700 } as const;
  return (
    <Svg viewBox="0 0 520 300" style={{ width: "100%", height: 150 }}>
      <Rect x="90" y="40" width="340" height="150" fill={C.ink} stroke={C.edge} strokeWidth={2} />
      <Text x="260" y="95" textAnchor="middle" fill={C.white} style={{ ...font, fontSize: 20 }}>
        BEIRUT DUTY FREE
      </Text>
      <Text x="260" y="118" textAnchor="middle" fill={C.muted} style={{ ...font, fontWeight: 600, fontSize: 10 }}>
        × PARTNER
      </Text>
      <Text x="260" y="150" textAnchor="middle" fill={C.mint} style={{ ...font, fontWeight: 400, fontSize: 11 }}>
        EVENT TITLE · DATE
      </Text>
      <G stroke={C.muted} strokeWidth={3}>
        <Line x1="60" y1="60" x2="60" y2="230" />
        <Line x1="260" y1="20" x2="260" y2="40" />
        <Line x1="460" y1="60" x2="460" y2="230" />
      </G>
      <Path d="M60 60 L104 78 L60 96 Z" fill={C.ink} stroke={C.muted} strokeWidth={2} />
      <Path d="M460 60 L504 78 L460 96 Z" fill={C.coral} />
      <Rect x="120" y="200" width="280" height="14" rx="2" fill={C.ink} />
      <Rect x="120" y="214" width="280" height="60" fill={C.table} />
      <Rect x="150" y="190" width="70" height="10" rx="1" fill={C.surface} />
      <Rect x="300" y="190" width="70" height="10" rx="1" fill={C.surface} />
      <Rect x="235" y="186" width="50" height="14" rx="1" fill={C.coral} />
      <Line x1="90" y1="274" x2="430" y2="274" stroke={C.edge} strokeWidth={2} />
    </Svg>
  );
}

function fieldValue(id: FieldId, vars: EventVars) {
  const v = vars[id];
  if (!v) return "—";
  if (id === "evDate") {
    const d = new Date(`${v}T00:00:00`);
    return isNaN(d.getTime()) ? v : fmtDate(d);
  }
  if (id === "evTime") {
    const d = new Date(`2000-01-01T${v}:00`);
    return isNaN(d.getTime()) ? v : fmtTime(d);
  }
  return v;
}

export default function EventKitPdf({ vars, checks }: { vars: EventVars; checks: Record<string, 1> }) {
  const E = eventStart(vars);
  const eventName = vars.evName || "Event";
  const done = ZONES.reduce((n, z) => n + z.items.filter((i) => checks[i.id]).length, 0);

  return (
    <Document title={`BDF Event Kit – ${eventName}`} author="VIPMINDS" subject="Beirut Duty Free event checklist" creator="VIPMINDS">
      {/* Page 1: cover and event details */}
      <Page size="A4" style={s.page}>
        <View style={s.cover}>
          <View style={s.coverText}>
            <Text style={s.kicker}>Beirut Duty Free · Events protocol</Text>
            <Text style={s.h1}>{"Event\nKit"}</Text>
            <Text style={s.sub}>
              The standard set-up for every signing, ceremony, partnership announcement or press moment at BDF. Same room, same look, every
              time.
            </Text>
            <View style={s.meta}>
              {[
                ["Current event", eventName],
                ["When", E ? `${fmtDate(E)}, ${fmtTime(E)}` : "Date to confirm"],
                ["Where", vars.evVenue || "BDF"],
                ["Prepared by", "VIPMINDS, AOR for Beirut Duty Free"],
              ].map(([label, value]) => (
                <View key={label} style={s.metaItem}>
                  <Text style={s.metaLabel}>{label}</Text>
                  <Text style={s.metaValue}>{value}</Text>
                </View>
              ))}
            </View>
          </View>
          <View style={s.stage}>
            <Stage />
          </View>
        </View>
        <View style={s.band}>
          <Wordmark />
          <Text style={s.cities}>Beirut · Las Vegas · Beverly Hills</Text>
        </View>

        <View style={s.body}>
          <View style={s.section}>
            <SectionHead title="This event" />
            <View style={s.fields}>
              {EVENT_FIELDS.map((f) => (
                <View key={f.id} style={[s.field, f.wide || f.id === "evDate" ? s.fieldWide : {}]}>
                  <Text style={s.label}>{f.label}</Text>
                  <Text style={s.valueBox}>{fieldValue(f.id, vars)}</Text>
                </View>
              ))}
            </View>
            <SubHead title="Quantities for this event" />
            <View style={s.qtyGrid}>
              {QTY_FIELDS.map((q) => (
                <View key={q.id} style={s.qty}>
                  <Text style={[s.label, s.qtyLabel]}>{q.label}</Text>
                  <Text style={s.qtyBox}>{vars[q.id] || "0"}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </Page>

      {/* Following pages: checklist, timing, and the protocol */}
      <Page size="A4" style={[s.page, s.flowPage]} wrap>
        <View>
          <SectionHead
            title="The standard room kit"
            intro="Everything that should be in the room, with who is responsible for it."
          />
          <View style={s.progressRow}>
            <Text style={s.progressText}>
              {done} of {KIT_TOTAL} ready
            </Text>
            <View style={s.bar}>
              <View style={[s.barFill, { width: `${(100 * done) / KIT_TOTAL}%` }]} />
            </View>
            <View style={s.legend}>
              <WhoTag who="v" />
              <Text style={s.legendText}>designs and delivers</Text>
              <WhoTag who="b" />
              <Text style={s.legendText}>arranges on site</Text>
              <WhoTag who="vb" />
              <Text style={[s.legendText, { marginRight: 0 }]}>shared</Text>
            </View>
          </View>

          {ZONES.map((zone) => (
            <View key={zone.title}>
              <SubHead title={zone.title} />
              {zone.items.map((item) => {
                const isDone = !!checks[item.id];
                return (
                  <View key={item.id} style={s.item} wrap={false}>
                    <View style={[s.box, isDone ? s.boxOn : {}]}>
                      {isDone ? (
                        <Svg viewBox="0 0 10 10" style={{ width: 7, height: 7 }}>
                          <Path d="M1.5 5.2 L4 7.6 L8.6 2.4" stroke={C.white} strokeWidth={1.6} fill="none" />
                        </Svg>
                      ) : null}
                    </View>
                    <Text style={[s.itemText, isDone ? s.itemDone : {}]}>
                      <Text style={isDone ? {} : s.bold}>
                        <Filled template={item.bold} vars={vars} done={isDone} />
                      </Text>
                      <Filled template={item.text} vars={vars} done={isDone} />
                    </Text>
                    <WhoTag who={item.who} />
                  </View>
                );
              })}
            </View>
          ))}
        </View>

        <View style={s.section}>
          <SectionHead
            title="Timing"
            intro="The interval between milestones is fixed, so every date below follows from the event date and time."
          />
          <View style={s.th}>
            <Text style={[s.thCell, { width: "27%" }]}>Date and time</Text>
            <Text style={[s.thCell, { width: "41%" }]}>Milestone</Text>
            <Text style={[s.thCell, { width: "18%" }]}>Fixed interval</Text>
            <Text style={[s.thCell, { width: "14%" }]}>Who</Text>
          </View>
          {STEPS.map((step, i) => {
            const d = E ? step.fwd(E) : null;
            return (
              <View key={step.key} style={[s.tr, i % 2 ? s.trEven : {}, step.anchor ? s.trEvent : {}]} wrap={false}>
                <View style={[s.td, { width: "27%" }]}>
                  <Text style={s.tdFirst}>{d ? fmtDate(d) : "To confirm"}</Text>
                  {d ? <Text style={[s.tdSmall, step.anchor ? { color: C.coral } : {}]}>{fmtTime(d)}</Text> : null}
                </View>
                <Text style={[s.td, { width: "41%" }, step.anchor ? { fontWeight: 600, color: C.ink } : {}]}>{step.milestone}</Text>
                <Text style={[s.td, { width: "18%" }]}>{step.interval}</Text>
                <Text style={[s.td, { width: "14%" }]}>{step.who}</Text>
              </View>
            );
          })}
        </View>

        <View style={s.section}>
          <SectionHead
            title="On the day"
            intro="Set-up is finished two hours before the start. One person from BDF and one from VIPMINDS check the room together, then the photographer takes over."
          />
          <View style={s.cards} wrap={false}>
            {SHOTS.map((shot, i) => (
              <View key={shot.title} style={[s.cardCell, { width: "25%" }]}>
                <View style={s.card}>
                  <Text style={s.cardN}>{i + 1}</Text>
                  <Text style={s.cardTitle}>{shot.title}</Text>
                  <Text style={s.cardBody}>{shot.body}</Text>
                </View>
              </View>
            ))}
          </View>
          <View style={s.cards} wrap={false}>
            {[
              { title: "Two rules that make the photos work", items: PHOTO_RULES, hot: true },
              { title: "After the event", items: AFTER_EVENT, hot: false },
            ].map((c) => (
              <View key={c.title} style={[s.cardCell, { width: "50%" }]}>
                <View style={[s.card, c.hot ? s.cardHot : {}]}>
                  <Text style={s.cardTitle}>{c.title}</Text>
                  {c.items.map((li) => (
                    <View key={li} style={s.li}>
                      <View style={s.bullet} />
                      <Text style={[s.cardBody, { flex: 1 }]}>{li}</Text>
                    </View>
                  ))}
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={s.section}>
          <SectionHead
            title="What VIPMINDS delivers every time"
            intro="All of it comes from the same master templates. Only the partner logo, the title, the date and the names change from one event to the next."
          />
          <View style={s.th}>
            <Text style={[s.thCell, { width: "30%" }]}>Item</Text>
            <Text style={[s.thCell, { width: "35%" }]}>Format</Text>
            <Text style={[s.thCell, { width: "35%" }]}>Note</Text>
          </View>
          {ASSET_ROWS.map(([item, format, note], i) => (
            <View key={item} style={[s.tr, i % 2 ? s.trEven : {}]} wrap={false}>
              <Text style={[s.td, s.tdFirst, { width: "30%" }]}>{item}</Text>
              <Text style={[s.td, { width: "35%" }]}>{format}</Text>
              <Text style={[s.td, { width: "35%" }]}>{note}</Text>
            </View>
          ))}
        </View>

        <View style={s.section} wrap={false}>
          <SectionHead
            title="One message starts everything"
            intro="When an event is confirmed, BDF sends VIPMINDS one email or WhatsApp covering the points below. Ideally five working days ahead."
          />
          <View style={s.cards} wrap={false}>
            {BRIEF_CARDS.map((c) => (
              <View key={c.title} style={[s.cardCell, { width: "33.333%" }]} wrap={false}>
                <View style={[s.card, c.hot ? s.cardHot : {}]}>
                  <Text style={s.cardTitle}>{c.title}</Text>
                  <Text style={s.cardBody}>{c.body}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={s.close} wrap={false}>
          <View style={{ flex: 1.3 }}>
            <Text style={s.closeH}>Same room. Same look. Every time.</Text>
            <View style={s.closeRule} />
            <Text style={s.closeP}>
              When an event is confirmed, send us the brief and we take it from there. Questions on this protocol go to the VIPMINDS team.
            </Text>
          </View>
          <View style={s.contact}>
            <Text style={[s.metaLabel, { marginBottom: 6 }]}>Contact</Text>
            <Text style={s.contactLine}>{CONTACT.company}</Text>
            <Text style={s.contactLine}>{CONTACT.role}</Text>
            <Text style={[s.contactLine, { color: C.mint }]}>{CONTACT.email}</Text>
            <Text style={s.contactLine}>{CONTACT.phone}</Text>
          </View>
        </View>
      </Page>
    </Document>
  );
}
