export type Brand = {
  /** Tier: t1 = top priority */
  t: "t1" | "t2";
  /** Category */
  c: "spirits" | "beauty" | "food" | "other";
  /** Name */
  n: string;
  /** Portfolio */
  p: string;
  /** The ask */
  a: string;
};

export const brands: Brand[] = [
  { t: "t1", c: "spirits", n: "Pernod Ricard", p: "Chivas, Royal Salute, Ballantine’s, Glenlivet, Jameson, Absolut, Martell, Mumm", a: "Christmas gifting in Arrivals, a Beirut-only pack for October, a booklet double page, an app launch offer." },
  { t: "t1", c: "spirits", n: "Diageo", p: "Johnnie Walker, Talisker, Singleton, Smirnoff, Tanqueray, Don Julio, Baileys", a: "A Johnnie Walker Christmas corner, a booklet page, an October exclusive, a member price." },
  { t: "t1", c: "spirits", n: "Moët Hennessy", p: "Moët, Veuve Clicquot, Dom Pérignon, Ruinart, Hennessy, Glenmorangie, Belvedere", a: "A champagne moment for the Christmas evening, a booklet page, a top tier offer." },
  { t: "t1", c: "beauty", n: "L’Oréal", p: "Lancôme, Armani, YSL, Prada, Valentino, Mugler, Azzaro, Kérastase", a: "Christmas gifting, fragrance exclusives for October, booklet pages, app offers, samples for Travel Stories." },
  { t: "t1", c: "beauty", n: "Estée Lauder", p: "Estée Lauder, MAC, Clinique, Jo Malone, Tom Ford", a: "Christmas gifting, a booklet page, an app offer, samples for creators." },
  { t: "t1", c: "beauty", n: "Puig", p: "Carolina Herrera, Paco Rabanne, Jean Paul Gaultier, Nina Ricci, Loewe", a: "A launch exclusive for October, a booklet page, Christmas gifting." },
  { t: "t1", c: "food", n: "Mondelez", p: "Toblerone, Cadbury, Milka, Côte d’Or, Oreo", a: "Christmas family gifting, a booklet page, a personalised Toblerone sleeve." },
  { t: "t1", c: "food", n: "Ferrero", p: "Ferrero Rocher, Kinder, Nutella, Tic Tac", a: "Ferrero Rocher in Arrivals, Kinder for the children, a booklet page." },
  { t: "t1", c: "food", n: "Mars", p: "M&M’s, Snickers, Twix, Maltesers, Celebrations", a: "M&M’s in the Christmas tunnel, a booklet page." },
  { t: "t2", c: "spirits", n: "Bacardi", p: "Bacardi, Grey Goose, Bombay Sapphire, Dewar’s, Patrón", a: "A Christmas bar moment, a booklet page, an exclusive pack." },
  { t: "t2", c: "spirits", n: "William Grant & Sons", p: "Glenfiddich, Balvenie, Grant’s, Hendrick’s", a: "A Glenfiddich gifting corner, a booklet page, an October exclusive." },
  { t: "t2", c: "spirits", n: "Edrington", p: "The Macallan, Famous Grouse", a: "A Macallan exclusive for October, a booklet page, a top tier offer." },
  { t: "t2", c: "spirits", n: "Suntory Global Spirits", p: "Jim Beam, Maker’s Mark, Laphroaig, Bowmore, Yamazaki, Hibiki", a: "Japanese whisky for October, a booklet page." },
  { t: "t2", c: "spirits", n: "Brown-Forman", p: "Jack Daniel’s, Woodford Reserve", a: "A Christmas pack, a booklet page." },
  { t: "t2", c: "beauty", n: "Coty", p: "Burberry, Gucci, Calvin Klein, Marc Jacobs, Hugo Boss, Chloé", a: "A gift set exclusive, a booklet page." },
  { t: "t2", c: "beauty", n: "LVMH Beauty", p: "Dior, Guerlain, Givenchy, Kenzo, Acqua di Parma", a: "A prestige gifting moment, a premium booklet position, a top tier offer." },
  { t: "t2", c: "beauty", n: "Shiseido", p: "Shiseido, Narciso Rodriguez, Issey Miyake, Nars", a: "A booklet page, product for Travel Stories, an October exclusive." },
  { t: "t2", c: "beauty", n: "Clarins", p: "Clarins", a: "A booklet page, a gift set exclusive." },
  { t: "t2", c: "beauty", n: "Interparfums", p: "Lanvin, Roberto Cavalli, Guess", a: "An October exclusive, a booklet page." },
  { t: "t2", c: "beauty", n: "Sisley", p: "Sisley", a: "A booklet page, a top tier offer." },
  { t: "t2", c: "beauty", n: "Sol de Janeiro", p: "Sol de Janeiro", a: "Product for Travel Stories, a booklet page." },
  { t: "t2", c: "food", n: "Lindt", p: "Lindt", a: "A Christmas display, a booklet page." },
  { t: "t2", c: "food", n: "Nestlé", p: "KitKat, Smarties, Quality Street", a: "A booklet page, KitKat Christmas gifting." },
  { t: "t2", c: "food", n: "Haribo", p: "Haribo", a: "Product for the Christmas activation, a booklet page." },
  { t: "t2", c: "food", n: "Godiva", p: "Godiva", a: "Christmas gifting, a booklet page." },
  { t: "t2", c: "food", n: "Storck", p: "Merci, Toffifee", a: "Merci gifting, a booklet page." },
  { t: "t2", c: "food", n: "Loacker", p: "Loacker", a: "A booklet page, a Christmas family pack." },
  { t: "t2", c: "food", n: "Hershey", p: "Hershey", a: "A booklet page." },
  { t: "t2", c: "food", n: "Toms", p: "Anthon Berg", a: "A booklet page." },
  { t: "t2", c: "other", n: "Tumi", p: "Tumi", a: "A booklet page, a top tier reward." },
  { t: "t2", c: "other", n: "Davidoff", p: "Davidoff cigars", a: "A booklet page, Christmas gifting." },
];
