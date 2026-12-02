const HOUR = 3600e3;

function shiftWorkingDays(d: Date, n: number, dir: 1 | -1) {
  const x = new Date(d);
  while (n > 0) {
    x.setDate(x.getDate() + dir);
    if (x.getDay() !== 0 && x.getDay() !== 6) n--;
  }
  return x;
}

function at(d: Date, h: number, m = 0) {
  const x = new Date(d);
  x.setHours(h, m, 0, 0);
  return x;
}

export type Step = {
  key: string;
  milestone: string;
  interval: string;
  who: string;
  anchor?: boolean;
  /** Milestone date from the event start. */
  fwd: (E: Date) => Date;
  /** Event start from a milestone date (keeping the current event time for day-based steps). */
  back: (d: Date, E: Date) => Date;
};

function workingDaysBefore(n: number, h: number): Pick<Step, "fwd" | "back"> {
  return {
    fwd: (E) => at(shiftWorkingDays(E, n, -1), h),
    back: (d, E) => at(shiftWorkingDays(d, n, 1), E.getHours(), E.getMinutes()),
  };
}

function hoursOffset(h: number): Pick<Step, "fwd" | "back"> {
  return {
    fwd: (E) => new Date(E.getTime() + h * HOUR),
    back: (d) => new Date(d.getTime() - h * HOUR),
  };
}

export const STEPS: Step[] = [
  { key: "brief", milestone: "Brief sent: event details and the partner logo in vector format", interval: "5 working days before, 11:00am", who: "BDF", ...workingDaysBefore(5, 11) },
  { key: "visuals", milestone: "All visuals sent for approval in one file", interval: "3 working days before, 5:00pm", who: "VIPMINDS", ...workingDaysBefore(3, 17) },
  { key: "approve", milestone: "Visuals approved, printing starts", interval: "2 working days before, 11:00am", who: "BDF", ...workingDaysBefore(2, 11) },
  { key: "room", milestone: "Room prepared: screens tested with the welcome loop, flags and furniture in place, names checked", interval: "1 working day before, 5:00pm", who: "BDF + VIPMINDS", ...workingDaysBefore(1, 17) },
  { key: "check", milestone: "Set-up complete, joint check of the room", interval: "2 hours before", who: "BDF + VIPMINDS", ...hoursOffset(-2) },
  { key: "photo", milestone: "Photographer on site with the shot list", interval: "1 hour before", who: "Both", ...hoursOffset(-1) },
  { key: "event", milestone: "The event", interval: "Anchor", who: "Everyone", anchor: true, ...hoursOffset(0) },
  { key: "content", milestone: "Photos and video sent to VIPMINDS", interval: "24 hours after", who: "BDF", ...hoursOffset(24) },
  { key: "publish", milestone: "Post, story and press release approved and published; partner receives the photos and the approved post", interval: "48 hours after", who: "VIPMINDS, BDF approves", ...hoursOffset(48) },
];

const pad = (n: number) => (n < 10 ? "0" : "") + n;

/** Format a Date as a datetime-local input value (YYYY-MM-DDTHH:MM). */
export function toLocal(d: Date) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
