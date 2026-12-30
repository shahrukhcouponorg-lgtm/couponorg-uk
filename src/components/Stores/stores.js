import { useState } from "react";

const SITE = "https://www.couponorg.com";
/* ---------- Data: stores yahan badlo ----------
   "Letter": [us letter ke total stores, "Naam;coupons;offers;slug|..."]
   Abhi har letter ke kuch hi stores hain (sample). */
const RAW = {
  "#": [23, "1-800-GOT-JUNK?;2;5;1800gotjunk|100 Percent Pure;1;7;100percentpure|123Pneus FR;1;5;fr-123pneus|1800 Contacts;0;10;1800contacts"],
  "A": [175, "A Premium;3;7;apremium|A101 TR;2;4;tr-a101|Abbode;1;8;abbode|ABC Carpet & Home;2;6;abccarpetandhome|AbeBooks DE;0;7;abebooks|Abercrombie & Fitch;0;6;abercrombieandfitch|Above The Clouds AU;1;8;au-abovetheclouds|Academy;0;9;academy"],
  "B": [219, "B & Q UK;1;5;uk-bandq|B&H Photo Video;2;5;bandhphotovideo|B&Q  IE;0;7;ie-bandq|Babbel;1;7;babbel"],
  "C": [175, "C&A ES;2;5;es-canda|C&A FR;2;5;fr-canda|C&A NL;2;5;nl-canda|C&A PL;2;5;pl-canda"],
  "D": [103, "D'Artagnan;2;5;dartagnan|Dagne Dover;2;5;dagnedover|Daily Harvest;1;5;dailyharvest|Dainese;1;6;dainese"],
  "E": [124, "E-win;3;5;e-win|EaseUS;0;9;easeus|Easeus-Software;2;4;easeussoftware|East Essence;1;5;eastessence"],
  "F": [144, "FAB CBD;2;6;fabcbd|FabFitFun;2;4;fabfitfun|Fabletics;0;6;fabletics|Faherty;2;6;faherty"],
  "G": [114, "G Adventures;3;5;gadventures|G Star RAW;2;4;gstarraw|G2A UK;1;5;uk-g2a|Gabb;0;8;gabb"],
  "H": [119, "H&M TR;0;8;tr-h-and-m|H&M UAE;3;4;uae-handm|H&R Block;0;6;handrlock|H10 Hotels;2;4;h10hotels"],
  "I": [57, "I Love Dooney;3;5;ilovedooney|I Love Linen Au;1;7;au-llovelinen|IBEROSTAR;2;4;iberostar|iBuyPower;2;5;ibuypower"],
  "J": [66, "J. Jill;1;5;jjill|J.Crew;1;5;jcrew|J.McLaughlin;2;4;jmclaughlin|J&P Cycles;0;6;jandpcycles"],
  "K": [83, "Ka'Chava;2;5;kachava|Kama Ayurveda US;1;6;us-kamaayurveda|Kansept;1;7;kansept|Kanuk;2;8;kanuk"],
  "L": [134, "L Equipeur CA;2;4;ca-lequipeur|L.L. Bean;2;5;llbean|La Garconne;1;8;lagarconne|La Roche-Posay;0;6;larocheposay"],
  "M": [136, "M.Gemi;2;7;mgemi|M.M. LaFleur;2;8;mmlafleur|Maamgic;4;4;maamgic|Mac cosmetics;0;10;maccosmetics"],
  "N": [84, "NA-KD;0;6;nakd|Nadine West;2;4;nadinewest|Naghedi;1;5;naghedi|Namecheap;2;10;namecheap"],
  "O": [79, "O'Neill;1;9;oneill|Oars + Alps;2;6;oarsalps|Oasis UK;2;4;uk-oasis|Ocado UK;2;5;uk-ocado"],
  "P": [144, "P.E Nation AU;1;8;au-penation|PacSun;3;5;pacsun|Paige;2;5;paige|Pair Eyewear;0;6;paireyewear"],
  "Q": [9, "Qalo;2;4;qalo|Qatar Airways;5;2;qatarairways|Qatar Airways UK;9;12;uk-qatarairways|Qlife Bike;2;9;qlifebike"],
  "R": [116, "Rachio;2;5;rachio|Rack Room Shoes;2;4;rackroomshoes|Radisson Hotels;2;4;radissonhotels|Radisson UK;1;7;uk-radisson"],
  "S": [250, "Saatva;2;7;saatva|Sachin & Babi;3;10;sachinandbabi|Safariland;1;7;safariland|Safelite;3;3;safelite"],
  "T": [165, "T mobile PL;2;4;pl-tmobile|T-Mobile;1;6;tmobile|T.J.Maxx;0;6;tjmaxx|Tackle Direct;0;6;tackledirect"],
  "U": [45, "U Beauty;3;3;ubeauty|Uber eats;1;6;ubereats|Ubisoft;1;7;ubisoft|Udemy;2;6;udemy"],
  "V": [77, "Valyou Furniture;2;10;valyoufurniture|Van Graaf PL;2;4;pl-vangraaf|Vans;2;4;vans|Vantrue;1;5;vantrue"],
  "W": [90, "Wacom;1;7;wacom|Wagjag;2;4;wagjag|Walgreens;1;5;walgreens|WalkingPad;2;8;walkingpad"],
  "X": [7, "Xcaret;3;4;xcaret|Xchair;1;7;xchair|Xero Shoes;2;9;xeroshoes|Xfinity;0;6;xfinity"],
  "Y": [16, "Yarnspirations;1;5;yarnspirations|Yelloh;2;4;yelloh|Yellow Leaf Hammocks;1;6;yellowleafhammocks|YFN;2;9;yfn"],
  "Z": [34, "Z Gallerie;2;7;zgallerie|Zadig & Voltaire;2;7;zadigandvoltaire|Zaful;7;4;zaful|Zaful DE;6;3;de-zaful"],
};

export const TOTAL_STORES = 2788;
export const LETTERS = ["All", ...Object.keys(RAW).sort((a, b) => (a === "#" ? -1 : b === "#" ? 1 : a.localeCompare(b)))];

const COLORS = ["#1565c0", "#6a2ec2", "#00796b", "#c2410c", "#ad1457", "#2c3b93"];
const colorOf = (name) => COLORS[(name.charCodeAt(0) + name.length) % COLORS.length];
const link = (slug) => `/stores/${slug}`;

export const POPULAR = [
  ["Amazon", "amazon", 8], ["Nike", "nike", 7], ["Adidas", "adidas", 8],
  ["Booking.com", "booking", 14], ["Samsung", "samsung", 15],
  ["Expedia", "expedia", 20], ["AliExpress", "aliexpress", 13],
].map(([name, slug, total]) => ({ name, total, href: link(slug), color: colorOf(name) }));

const GROUPS = Object.fromEntries(
  Object.entries(RAW).map(([letter, [count, rows]]) => [
    letter,
    {
      letter,
      count,
      stores: rows.split("|").map((row) => {
        const [name, coupons, offers, slug] = row.split(";");
        return { name, coupons: Number(coupons), offers: Number(offers), href: link(slug), color: colorOf(name) };
      }),
    },
  ])
);

/* ---------- Search + A-Z filter ---------- */
export function useStores() {
  const [letter, setLetter] = useState("All");
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const all = LETTERS.slice(1);
  // "All" par pehle 5 group, search karte waqt saare
  const shown = letter !== "All" ? [letter] : q ? all : all.slice(0, 5);
  const groups = shown
    .map((key) => ({ ...GROUPS[key], stores: GROUPS[key].stores.filter((s) => s.name.toLowerCase().includes(q)) }))
    .filter((group) => group.stores.length);

  return { letter, setLetter, query, setQuery, groups };
}

export const findStore = (slug) =>
  [...Object.values(GROUPS).flatMap((g) => g.stores), ...POPULAR].find((s) => s.href === link(slug));