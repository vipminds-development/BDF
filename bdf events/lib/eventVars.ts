export const EVENT_DEFAULTS = {
  evName: "USJ x BDF MOU signing",
  evPartner: "USJ School of Management",
  evDate: "2026-09-16",
  evTime: "15:00",
  evVenue: "BDF offices, meeting room",
  evGuests: "20",
  evTable: "2",
  qBackdrop: "1",
  qFlags: "3",
  qRollups: "2",
  qFolders: "2",
  qCopies: "1",
  qPens: "3",
  qPlates: "2",
  qTableFlags: "2",
  qScreens: "2",
  qSigns: "3",
  qLectern: "1",
  qChairs: "20",
};

export type FieldId = keyof typeof EVENT_DEFAULTS;
export type EventVars = Record<FieldId, string>;

export const EVENT_FIELDS: { id: FieldId; label: string; type: string; wide?: boolean; min?: number }[] = [
  { id: "evName", label: "Event name", type: "text", wide: true },
  { id: "evPartner", label: "Partner", type: "text", wide: true },
  { id: "evDate", label: "Date", type: "date" },
  { id: "evTime", label: "Start time", type: "time" },
  { id: "evVenue", label: "Venue and room", type: "text", wide: true },
  { id: "evGuests", label: "Guests expected", type: "number", min: 0 },
  { id: "evTable", label: "People at the table", type: "number", min: 1 },
];

export const QTY_FIELDS: { id: FieldId; label: string }[] = [
  { id: "qBackdrop", label: "Backdrop" },
  { id: "qFlags", label: "Floor flags" },
  { id: "qRollups", label: "Roll-up banners" },
  { id: "qFolders", label: "Signing folders" },
  { id: "qCopies", label: "Spare document copies" },
  { id: "qPens", label: "Pens" },
  { id: "qPlates", label: "Name plates" },
  { id: "qTableFlags", label: "Table flags" },
  { id: "qScreens", label: "Screens" },
  { id: "qSigns", label: "Directional signs" },
  { id: "qLectern", label: "Lectern signs" },
  { id: "qChairs", label: "Chairs" },
];

export const VARS_KEY = "bdf-event-kit-vars-v1";
export const CHECKS_KEY = "bdf-event-kit-v1";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export function fmtDate(d: Date) {
  return `${DAYS[d.getDay()]} ${d.getDate()} ${MONS[d.getMonth()]} ${d.getFullYear()}`;
}

export function fmtTime(d: Date) {
  const m = d.getMinutes();
  const ap = d.getHours() >= 12 ? "pm" : "am";
  const h = d.getHours() % 12 || 12;
  return `${h}:${m < 10 ? "0" : ""}${m}${ap}`;
}

/** The event start as a Date, or null when no date is set. */
export function eventStart(vars: EventVars): Date | null {
  if (!vars.evDate) return null;
  const d = new Date(`${vars.evDate}T${vars.evTime || "15:00"}:00`);
  return isNaN(d.getTime()) ? null : d;
}
