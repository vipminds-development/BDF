import type { EventVars, FieldId } from "./eventVars";

export type Who = "v" | "b" | "vb";

export const WHO_LABEL: Record<Who, string> = { v: "VIPMINDS", b: "BDF", vb: "Both" };

/**
 * Item text templates. `{qSomething}` inserts a quantity from the event form,
 * `{partner}` inserts the partner name.
 */
export type KitItem = { id: string; who: Who; bold: string; text: string };
export type Zone = { title: string; items: KitItem[] };

export const ZONES: Zone[] = [
  {
    title: "Behind the table",
    items: [
      { id: "k1", who: "v", bold: "{qBackdrop} press backdrop", text: " with the BDF logo, the partner logo, the event title and the date. This is the main photo background." },
      { id: "k2", who: "b", bold: "{qFlags} floor flags", text: " on poles: the Lebanese flag in the centre, BDF and {partner} flags on either side." },
      { id: "k3", who: "v", bold: "{qRollups} roll-up banners", text: ": one at the entrance of the building or floor, one inside the room to the side of the table." },
    ],
  },
  {
    title: "On the table",
    items: [
      { id: "k4", who: "v", bold: "Table runner", text: " or cloth in BDF dark blue." },
      { id: "k5", who: "vb", bold: "{qFolders} signing folders", text: " with the printed documents inside, one per signatory, plus {qCopies} spare copy. BDF prints, VIPMINDS supplies the covers." },
      { id: "k6", who: "v", bold: "{qPens} branded pens", text: ", spare included." },
      { id: "k7", who: "v", bold: "{qPlates} name plates", text: ", one per person at the table: name, title, organisation." },
      { id: "k8", who: "b", bold: "{qTableFlags} small table flags", text: ", BDF and {partner}, if the table is wide enough." },
      { id: "k9", who: "b", bold: "Water and glasses.", text: " No plastic bottles in the photo." },
    ],
  },
  {
    title: "Screens",
    items: [
      { id: "k10", who: "v", bold: "Welcome screen", text: " on {qScreens} screens (room and reception): both logos, event title, date and the BDF signature line, looping for the whole event." },
      { id: "k11", who: "v", bold: "Presentation", text: " on the BDF event template. Partner slides, if any, checked the day before." },
      { id: "k12", who: "b", bold: "Screens tested", text: " before guests arrive, cables out of sight." },
    ],
  },
  {
    title: "Around the room",
    items: [
      { id: "k13", who: "v", bold: "{qSigns} directional signs", text: " from reception to the room, including one on the door." },
      { id: "k14", who: "v", bold: "{qLectern} lectern sign", text: " with the BDF logo, if there are speeches." },
      { id: "k15", who: "b", bold: "{qChairs} chairs", text: " facing the table, front row kept for the {partner}'s senior guests and BDF management." },
      { id: "k16", who: "b", bold: "Gift or welcome pack", text: " for the partner, if BDF wishes. BDF branded, not co-branded." },
      { id: "k17", who: "b", bold: "Refreshments", text: " set up away from the signing table and the backdrop." },
    ],
  },
  {
    title: "Content capture",
    items: [
      { id: "k18", who: "vb", bold: "Photographer briefed", text: " with the shot list, on site one hour before." },
      { id: "k19", who: "b", bold: "Names and titles confirmed", text: " on the spot by one BDF person, for captions and the press release." },
      { id: "k20", who: "vb", bold: "Vertical story clip", text: " filmed: the handshake and the signing." },
    ],
  },
];

export const KIT_TOTAL = ZONES.reduce((n, z) => n + z.items.length, 0);

export type TemplatePart = { kind: "text" | "qty" | "partner"; value: string };

/** Split a template into plain text, quantity and partner parts, with values filled in. */
export function fillTemplate(template: string, vars: EventVars): TemplatePart[] {
  return template.split(/(\{\w+\})/).filter(Boolean).map((chunk) => {
    const token = chunk.match(/^\{(\w+)\}$/)?.[1];
    if (token === "partner") return { kind: "partner", value: vars.evPartner || "Partner" };
    if (token && token in vars) return { kind: "qty", value: vars[token as FieldId] || "0" };
    return { kind: "text", value: chunk };
  });
}
