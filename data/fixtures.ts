import { clubs } from "./clubs";

export type Code = "football" | "hurling" | "club";
export type Grade = "Senior" | "Under 20" | "Minor";

export type Match = {
  id: string;
  /** ISO local date and time. Left out where the source gives no date. */
  dateTime?: string;
  /** Throw-in time. Set on fixtures, not on results. */
  time?: string;
  code: Code;
  competition: string;
  round?: string;
  grade: Grade;
  home: string;
  away: string;
  /** Goals-points, for example "1-16". Set on results. */
  homeScore?: string;
  awayScore?: string;
  /** Empty where the source gives no venue. */
  venue: string;
};

const counties = [
  "Louth", "Armagh", "Cavan", "Cork", "Derry", "Donegal", "Down", "Dublin", "Fermanagh",
  "Kildare", "Longford", "Mayo", "Meath", "Monaghan", "Offaly", "Roscommon", "Sligo",
  "Tyrone", "Westmeath", "Wexford", "Wicklow",
];

export const crests: Record<string, string> = Object.fromEntries([
  ...counties.map((name) => [name, `/crests/${name.toLowerCase()}.png`]),
  ...clubs.map((club) => [club.name, club.crest]),
]);

export const crestFor = (team: string) => crests[team] ?? "/crests/louth.png";

const league = {
  code: "football",
  competition: "Allianz National Football League, Division 2",
  grade: "Senior",
} as const;

const hurlingLeague = {
  code: "hurling",
  competition: "Allianz National Hurling League, Division 3",
  grade: "Senior",
} as const;

/** Louth's 2027 league matches. Football comes first: the homepage shows the first four. Sources are listed in CLAUDE.md. */
export const fixtures = [
  {
    id: "louth-dublin",
    dateTime: "2027-01-23T14:30",
    time: "14:30",
    ...league,
    round: "Round 1",
    home: "Louth",
    away: "Dublin",
    venue: "Páirc Grattan, Inniskeen",
  },
  {
    id: "tyrone-louth",
    dateTime: "2027-01-30T18:00",
    time: "18:00",
    ...league,
    round: "Round 2",
    home: "Tyrone",
    away: "Louth",
    venue: "O’Neills Healy Park, Omagh",
  },
  {
    id: "louth-down",
    dateTime: "2027-02-14T14:00",
    time: "14:00",
    ...league,
    round: "Round 3",
    home: "Louth",
    away: "Down",
    venue: "DEFY Páirc Mhuire, Ardee",
  },
  {
    id: "louth-wexford",
    dateTime: "2027-02-20T14:30",
    time: "14:30",
    ...league,
    round: "Round 4",
    home: "Louth",
    away: "Wexford",
    venue: "DEFY Páirc Mhuire, Ardee",
  },
  {
    id: "monaghan-louth",
    dateTime: "2027-02-28T14:00",
    time: "14:00",
    ...league,
    round: "Round 5",
    home: "Monaghan",
    away: "Louth",
    venue: "St Tiernach’s Park, Clones",
  },
  {
    id: "louth-cavan",
    dateTime: "2027-03-14T14:00",
    time: "14:00",
    ...league,
    round: "Round 6",
    home: "Louth",
    away: "Cavan",
    venue: "DEFY Páirc Mhuire, Ardee",
  },
  {
    id: "derry-louth",
    dateTime: "2027-03-21T13:30",
    time: "13:30",
    ...league,
    round: "Round 7",
    home: "Derry",
    away: "Louth",
    venue: "Find Insurance Owenbeg, Derry",
  },
  {
    id: "hurling-roscommon-louth",
    dateTime: "2027-01-23T14:00",
    time: "14:00",
    ...hurlingLeague,
    round: "Round 1",
    home: "Roscommon",
    away: "Louth",
    venue: "King & Moffatt Dr Hyde Park, Roscommon",
  },
  {
    id: "hurling-louth-longford",
    dateTime: "2027-01-30T14:00",
    time: "14:00",
    ...hurlingLeague,
    round: "Round 2",
    home: "Louth",
    away: "Longford",
    venue: "Louth GAA Training Centre, Darver",
  },
  {
    id: "hurling-mayo-louth",
    dateTime: "2027-02-07T14:00",
    time: "14:00",
    ...hurlingLeague,
    round: "Round 3",
    home: "Mayo",
    away: "Louth",
    venue: "Hastings Insurance MacHale Park, Castlebar",
  },
  {
    id: "hurling-louth-sligo",
    dateTime: "2027-02-21T14:00",
    time: "14:00",
    ...hurlingLeague,
    round: "Round 4",
    home: "Louth",
    away: "Sligo",
    venue: "Louth GAA Training Centre, Darver",
  },
  {
    id: "hurling-tyrone-louth",
    dateTime: "2027-02-28T14:00",
    time: "14:00",
    ...hurlingLeague,
    round: "Round 5",
    home: "Tyrone",
    away: "Louth",
    venue: "Garvaghey",
  },
  {
    id: "hurling-louth-derry",
    dateTime: "2027-03-06T14:00",
    time: "14:00",
    ...hurlingLeague,
    round: "Round 6",
    home: "Louth",
    away: "Derry",
    venue: "Louth GAA Training Centre, Darver",
  },
] satisfies Match[];

/** Shown in the red bar under the main menu. */
export const nextMatch = fixtures[0];

type Row = [
  date: string | undefined,
  home: string,
  homeScore: string,
  awayScore: string,
  away: string,
  venue: string,
  round?: string,
];

const build = (
  shared: Pick<Match, "code" | "competition" | "grade">,
  rows: Row[],
): Match[] =>
  rows.map(([dateTime, home, homeScore, awayScore, away, venue, round]) => ({
    ...shared,
    id: `${dateTime ?? round}-${home}-${away}`,
    dateTime,
    home,
    homeScore,
    awayScore,
    away,
    venue,
    round,
  }));

/** Real 2026 results. Sources are listed in CLAUDE.md. */
export const results: Match[] = [
  ...build({ code: "football", competition: "All-Ireland Senior Football Championship", grade: "Senior" }, [
    ["2026-07-11", "Mayo", "3-23", "0-15", "Louth", "Croke Park", "Semi-final"],
    ["2026-06-28", "Louth", "0-27", "2-18", "Monaghan", "Croke Park", "Quarter-final"],
    ["2026-06-14", "Louth", "2-20", "2-19", "Armagh", "Inniskeen", "Round 2"],
    ["2026-05-31", "Louth", "4-18", "1-24", "Dublin", "Croke Park", "Round 1"],
  ]),
  ...build({ code: "football", competition: "Leinster Senior Football Championship", grade: "Senior" }, [
    ["2026-05-02", "Louth", "0-10", "0-20", "Dublin", "O’Moore Park, Portlaoise", "Semi-final"],
    ["2026-04-19", "Louth", "1-25", "0-11", "Wexford", "Dr Cullen Park, Carlow", "Quarter-final"],
  ]),
  ...build({ code: "football", competition: "Allianz National Football League, Division 2", grade: "Senior" }, [
    ["2026-03-22", "Kildare", "0-25", "1-25", "Louth", "St Conleth’s Park, Newbridge", "Round 7"],
    ["2026-03-14", "Louth", "1-19", "0-18", "Derry", "DEFY Páirc Mhuire, Ardee", "Round 6"],
    ["2026-02-28", "Cavan", "1-12", "1-22", "Louth", "Breffni Park", "Round 5"],
    ["2026-02-22", "Louth", "1-15", "0-13", "Tyrone", "DEFY Páirc Mhuire, Ardee", "Round 4"],
    ["2026-02-14", "Meath", "1-20", "0-22", "Louth", "Croke Park", "Round 3"],
    ["2026-02-01", "Louth", "1-12", "1-17", "Cork", "Integral GAA Grounds, Drogheda", "Round 2"],
    ["2026-01-25", "Offaly", "0-19", "1-21", "Louth", "O’Connor Park, Tullamore", "Round 1"],
  ]),
  ...build({ code: "football", competition: "Leinster Under 20 Football Championship", grade: "Under 20" }, [
    ["2026-05-06", "Louth", "1-18", "0-23", "Kildare", "Parnell Park", "Final"],
    ["2026-04-01", "Dublin", "1-13", "2-13", "Louth", "Parnell Park"],
    ["2026-03-30", "Westmeath", "2-5", "3-13", "Louth", "Mullingar"],
  ]),
  ...build({ code: "football", competition: "Leinster Minor Football Championship", grade: "Minor" }, [
    ["2026-05-13", "Louth", "0-10", "1-11", "Kildare", "Hunterstown", "Semi-final"],
    ["2026-03-27", "Meath", "2-7", "0-14", "Louth", "Skryne"],
  ]),
  ...build({ code: "hurling", competition: "Nicky Rackard Cup", grade: "Senior" }, [
    ["2026-05-16", "Louth", "0-19", "3-22", "Mayo", "Darver", "Round 5"],
    ["2026-05-09", "Armagh", "3-16", "3-19", "Louth", "BOX-IT Athletic Grounds", "Round 4"],
    ["2026-04-25", "Louth", "2-14", "1-22", "Tyrone", "Dowdallshill", "Round 3"],
    ["2026-04-18", "Sligo", "1-31", "0-10", "Louth", "Markievicz Park", "Round 2"],
    ["2026-04-11", "Louth", "1-16", "0-15", "Fermanagh", "Dowdallshill", "Round 1"],
  ]),
  ...build({ code: "hurling", competition: "Allianz National Hurling League, Division 3", grade: "Senior" }, [
    ["2026-03-21", "Wicklow", "3-27", "0-11", "Louth", "Echelon Park, Aughrim", "Round 7"],
    ["2026-03-01", "Louth", "1-9", "3-20", "Donegal", "Darver", "Round 5"],
    ["2026-02-21", "Louth", "0-11", "0-14", "Roscommon", "Darver", "Round 4"],
    ["2026-02-08", "Fermanagh", "2-19", "3-20", "Louth", "Brewster Park, Enniskillen", "Round 3"],
    ["2026-01-31", "Louth", "0-16", "2-18", "Tyrone", "Darver", "Round 2"],
    ["2026-01-24", "Armagh", "1-15", "1-20", "Louth", "BOX-IT Athletic Grounds", "Round 1"],
  ]),
  ...build({ code: "club", competition: "CTI Intermediate Football Championship", grade: "Senior" }, [
    ["2026-10-25", "Stabannon Parnells", "0-13", "0-11", "St Bride’s", "The Grove, Castlebellingham", "Final"],
  ]),
  ...build({ code: "club", competition: "Senior Football Championship", grade: "Senior" }, [
    ["2026-10-04", "St Mochta’s", "1-21", "0-8", "St Joseph’s", "Dowdallshill", "Semi-final"],
  ]),
  ...build({ code: "club", competition: "Senior Hurling Championship", grade: "Senior" }, [
    ["2026-07-23", "Naomh Moninne", "2-23", "1-19", "St Fechin’s", "Dowdallshill", "Semi-final"],
  ]),
  ...build({ code: "club", competition: "John O’Neill Sand & Gravel League, Division 1", grade: "Senior" }, [
    [undefined, "Dreadnots", "1-18", "3-15", "Geraldines", "", "2026 season, round 6"],
    [undefined, "Dundalk Gaels", "0-11", "0-11", "Mattock Rangers", "", "2026 season, round 6"],
    [undefined, "Cooley Kickhams", "2-12", "0-10", "St Patrick’s", "", "2026 season, round 6"],
    [undefined, "Hunterstown Rovers", "3-13", "0-18", "St Mochta’s", "", "2026 season, round 6"],
    [undefined, "Newtown Blues", "0-11", "1-16", "St Joseph’s", "", "2026 season, round 6"],
    [undefined, "Naomh Máirtín", "0-8", "0-11", "St Mary’s, Ardee", "", "2026 season, round 6"],
  ]),
];

export type TableRow = {
  team: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  diff: number;
  points: number;
};

export type LeagueTable = {
  title: string;
  note: string;
  code: Code;
  grade: Grade;
  rows: TableRow[];
};

/** Two points for a win, one for a draw. */
const row = (team: string, won: number, drawn: number, lost: number, diff: number): TableRow => ({
  team,
  played: won + drawn + lost,
  won,
  drawn,
  lost,
  diff,
  points: won * 2 + drawn,
});

export const tables: LeagueTable[] = [
  {
    title: "Allianz National Football League, Division 2",
    note: "Final table, 2026",
    code: "football",
    grade: "Senior",
    rows: [
      row("Cork", 6, 0, 1, 5),
      row("Meath", 6, 0, 1, 33),
      row("Louth", 5, 0, 2, 21),
      row("Derry", 5, 0, 2, 46),
      row("Tyrone", 2, 1, 4, 5),
      row("Cavan", 2, 0, 5, -24),
      row("Kildare", 1, 1, 5, -23),
      row("Offaly", 0, 0, 7, -63),
    ],
  },
  {
    title: "Allianz National Hurling League, Division 3",
    note: "Final table, 2026",
    code: "hurling",
    grade: "Senior",
    rows: [
      row("Wicklow", 5, 0, 1, 82),
      row("Donegal", 5, 0, 1, 72),
      row("Roscommon", 4, 1, 1, 11),
      row("Tyrone", 3, 1, 2, 13),
      row("Louth", 2, 0, 4, -44),
      row("Armagh", 0, 1, 5, -67),
      row("Fermanagh", 0, 1, 5, -67),
    ],
  },
  {
    title: "John O’Neill Sand & Gravel League, Division 1",
    note: "After round 6, 2026",
    code: "club",
    grade: "Senior",
    rows: [
      row("St Joseph’s", 6, 0, 0, 46),
      row("Hunterstown Rovers", 4, 0, 2, 27),
      row("St Mary’s, Ardee", 4, 0, 2, 10),
      row("St Patrick’s", 4, 0, 2, 5),
      row("Cooley Kickhams", 3, 1, 1, 12),
      row("St Mochta’s", 3, 0, 2, 10),
      row("Geraldines", 3, 0, 3, -6),
      row("Dundalk Gaels", 2, 1, 3, -12),
      row("Dreadnots", 2, 0, 4, -23),
      row("Mattock Rangers", 1, 2, 3, -26),
      row("Naomh Máirtín", 1, 0, 5, -11),
      row("Newtown Blues", 0, 0, 6, -32),
    ],
  },
  {
    title: "John O’Neill Sand & Gravel League, Division 2",
    note: "After round 6, 2026",
    code: "club",
    grade: "Senior",
    rows: [
      row("Stabannon Parnells", 5, 0, 1, 29),
      row("Roche Emmets", 5, 0, 1, 24),
      row("Dundalk Young Irelands", 4, 0, 2, 21),
      row("Glen Emmets", 3, 1, 2, 19),
      row("St Fechin’s", 3, 1, 2, 5),
      row("Seán O’Mahony’s", 3, 0, 2, 1),
      row("Kilkerley Emmets", 3, 0, 3, -9),
      row("Oliver Plunketts", 2, 0, 3, -4),
      row("O’Raghallaighs", 2, 0, 4, -6),
      row("St Kevin’s", 2, 0, 4, -10),
      row("St Bride’s", 2, 0, 4, -20),
      row("John Mitchels", 0, 0, 6, -50),
    ],
  },
  {
    title: "John O’Neill Sand & Gravel League, Division 3",
    note: "After round 6, 2026",
    code: "club",
    grade: "Senior",
    rows: [
      row("O’Connells", 6, 0, 0, 71),
      row("Lann Léire", 6, 0, 0, 43),
      row("Naomh Fionnbarra", 5, 0, 1, 70),
      row("Wolfe Tones", 4, 0, 2, 53),
      row("Glyde Rangers", 4, 0, 2, 20),
      row("Cúchulainn Gaels", 3, 1, 2, -4),
      row("Clan na Gael", 3, 0, 2, 20),
      row("Annaghminnon Rovers", 3, 0, 3, -14),
      row("St Nicholas", 2, 1, 2, 2),
      row("Na Piarsaigh Blackrock", 2, 0, 3, -15),
      row("Westerns", 1, 0, 5, -25),
      row("Naomh Malachi", 0, 0, 6, -42),
      row("Seán McDermott’s", 0, 0, 6, -50),
      row("Dowdallshill", 0, 0, 5, -129),
    ],
  },
];

const months = [
  "January", "February", "March", "April", "May", "June", "July",
  "August", "September", "October", "November", "December",
];
const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function parts(iso: string) {
  const [year, month, day] = iso.slice(0, 10).split("-").map(Number);
  const weekday = days[new Date(Date.UTC(year, month - 1, day)).getUTCDay()];
  return { year, month: months[month - 1], day, weekday };
}

function ordinal(n: number) {
  if (n >= 11 && n <= 13) return `${n}th`;
  return n + (["th", "st", "nd", "rd"][n % 10] ?? "th");
}

/** "Sat, 23rd January 2027" */
export function formatMatchDate(iso: string) {
  const { weekday, day, month, year } = parts(iso);
  return `${weekday}, ${ordinal(day)} ${month} ${year}`;
}

/** "Sat 23 Jan 2027" */
export function formatShortDate(iso: string) {
  const { weekday, day, month, year } = parts(iso);
  return `${weekday} ${day} ${month.slice(0, 3)} ${year}`;
}
