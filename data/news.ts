export const newsCategories = [
  "Senior Intercounty Football",
  "Hurling",
  "Club",
  "Juvenile",
] as const;

export type NewsCategory = (typeof newsCategories)[number];

export type Article = {
  /** Also the URL: /news/[id] */
  id: string;
  title: string;
  category: NewsCategory;
  /** ISO date */
  date: string;
  image: string;
  /** What the photo shows, and who took it. */
  caption: string;
  summary: string;
  body: string[];
  /** Shown in the homepage hero. */
  featured?: boolean;
};

/**
 * Real 2026 stories, newest first. The facts come from reports on louthgaa.ie;
 * the wording here is our own. The finished site will load these from a CMS.
 */
export const articles: Article[] = [
  {
    id: "stabannon-win-seamus-flood-cup",
    title: "Stabannon Parnells win the Séamus Flood Cup",
    category: "Club",
    date: "2026-10-25",
    image: "/images/news/stabannon.jpg",
    caption: "Presentation to Stabannon Parnells after the intermediate final. Photo: Louth GAA",
    summary:
      "A late two-pointer from substitute Charlie McBride swung the CTI Intermediate Football Championship final against St Bride’s.",
    body: [
      "Stabannon Parnells are intermediate champions after a 0-13 to 0-11 win over St Bride’s at The Grove, Castlebellingham.",
      "There was little between the sides all afternoon. The decisive score came late, when substitute Charlie McBride landed a two-pointer to turn the match in Stabannon’s favour.",
      "Conor Clinton then added the point that sealed it, and the Séamus Flood Cup went home to Stabannon.",
    ],
  },
  {
    id: "st-fechins-hurling-quadruple",
    title: "St Fechin’s complete a hurling quadruple",
    category: "Hurling",
    date: "2026-10-15",
    image: "/images/news/st-fechins.jpg",
    caption: "St Fechin’s after the Senior Hurling League final in Darver. Photo: Louth GAA",
    summary:
      "The Termonfeckin club beat Naomh Moninne by two points in the Senior Hurling League final to finish the year with four titles.",
    body: [
      "St Fechin’s closed their season with a fourth trophy, beating Naomh Moninne by two points in the Louth Senior Hurling League final at Darver.",
      "Ronan Hackett scored two goals before the break and St Fechin’s led 2-7 to 1-7 at half-time. Conor Murphy had the Moninne goal, and Darren Geoghegan kept them in touch from placed balls.",
      "Darragh O’Gorman added another goal for St Fechin’s after the restart. Moninne pushed them to the end, but the Termonfeckin side held on.",
    ],
  },
  {
    id: "st-mochtas-reach-county-final",
    title: "St Mochta’s set up county final with Newtown Blues",
    category: "Club",
    date: "2026-10-04",
    image: "/images/news/st-mochtas-semi.jpg",
    caption: "St Mochta’s and St Joseph’s at Dowdallshill. Photo: Ciaran Culligan",
    summary:
      "A 1-21 to 0-8 semi-final win over St Joseph’s sends the Louth Village side through to the Joe Ward Cup decider.",
    body: [
      "St Mochta’s are into the Senior Football Championship final after a commanding 1-21 to 0-8 win over St Joseph’s at Dowdallshill.",
      "The league leaders had no answer to the pace of the Louth Village men, who struck the only goal of the game and pulled clear in the second half.",
      "Newtown Blues were waiting in the final. The Drogheda club went on to win the Joe Ward Cup for the 24th time, after a replay.",
    ],
  },
  {
    id: "poc-fada-cooley-mountains",
    title: "Poc Fada finals return to the Cooley Mountains",
    category: "Hurling",
    date: "2026-08-02",
    image: "/images/news/poc-fada.jpg",
    caption: "Poc Fada winners above the Cooley Peninsula. Photo: Louth GAA",
    summary:
      "Twenty-seven hurlers and camogie players take on the Annaverna course, with two Louth representatives in the field.",
    body: [
      "The M. Donnelly All-Ireland Poc Fada finals are back on Annaverna Mountain, with 27 competitors across senior and under-16 hurling and camogie.",
      "Darren Geoghegan and Maedbh Thornton carry Louth hopes. Colin Ryan of Limerick and Molly Lynch of Cork return to defend their titles.",
      "The event began in 1960 and takes its idea from the legend of Cú Chulainn, who is said to have crossed the Cooley Mountains striking his sliotar ahead of him and running to catch it.",
    ],
  },
  {
    id: "naomh-moninne-reach-hurling-final",
    title: "Geoghegan and Murphy send Naomh Moninne to the final",
    category: "Hurling",
    date: "2026-07-24",
    image: "/images/news/moninne.jpg",
    caption: "Naomh Moninne celebrate an earlier Senior Hurling Championship win. Photo: Louth GAA",
    summary:
      "Naomh Moninne beat St Fechin’s 2-23 to 1-19 in an open Senior Hurling Championship semi-final at Dowdallshill.",
    body: [
      "Naomh Moninne are through to the Louth Senior Hurling Championship final after a 2-23 to 1-19 win over St Fechin’s at Dowdallshill.",
      "Darren Geoghegan scored 0-14 and Conor Murphy finished with 2-3. Paddy Lynch hit 0-11 for St Fechin’s, including a sideline cut.",
      "Moninne led 1-15 to 1-10 at half-time. Murphy’s second goal, from a quick Geoghegan free, settled the contest near the end.",
    ],
  },
  {
    id: "sam-mulroy-100-appearances",
    title: "Sam Mulroy reaches 100 appearances for Louth",
    category: "Senior Intercounty Football",
    date: "2026-07-16",
    image: "/images/site/mulroy-croker.jpg",
    caption: "Sam Mulroy at Croke Park. Photo: Louth GAA",
    summary:
      "The Louth captain reached the milestone in the All-Ireland semi-final, with 33-474 to his name in county colours.",
    featured: true,
    body: [
      "Louth captain Sam Mulroy made his 100th senior appearance in the All-Ireland semi-final against Mayo at Croke Park.",
      "The Naomh Máirtín forward made his debut in the 2017 O’Byrne Cup against Meath. He has since scored 33-474, a total of 573 points, for the county.",
      "Mulroy was named captain ahead of the 2021 season. He has led Louth to league titles in Division 4 and Division 3, and lifted the Delaney Cup in 2025 when Louth beat Meath in the Leinster final. He was an All-Star the same year.",
    ],
  },
  {
    id: "mayo-end-louth-run",
    title: "Mayo end Louth’s All-Ireland run in the semi-final",
    category: "Senior Intercounty Football",
    date: "2026-07-13",
    image: "/images/news/mayo-semi-final.jpg",
    caption: "Ciarán Downey in action at Croke Park. Photo: Stephen McCarthy / Sportsfile",
    summary:
      "Louth’s first All-Ireland semi-final since 1957 finished 3-23 to 0-15 in Mayo’s favour. Ciarán Downey top-scored with 0-6.",
    featured: true,
    body: [
      "Louth’s championship is over after a 3-23 to 0-15 defeat to Mayo in the All-Ireland semi-final at Croke Park.",
      "Ciarán Downey led the scoring with 0-6, but three Mayo goals put the result beyond doubt.",
      "It closes a summer in which Louth beat Dublin, Armagh and Monaghan to reach the last four for the first time since 1957.",
    ],
  },
  {
    id: "louth-beat-monaghan-quarter-final",
    title: "Fourteen-man Louth into the All-Ireland semi-final",
    category: "Senior Intercounty Football",
    date: "2026-06-28",
    image: "/images/news/monaghan-quarter-final.jpg",
    caption: "Louth celebrate a score against Monaghan. Photo: Louth GAA",
    summary:
      "Down to 14 men after eight minutes, Louth kicked the last four points to beat Monaghan 0-27 to 2-18 at Croke Park.",
    featured: true,
    body: [
      "Louth are into the All-Ireland semi-finals after a 0-27 to 2-18 win over Monaghan at Croke Park.",
      "They did it the hard way. Seán Callaghan was sent off in the eighth minute and Louth played the rest of the match with 14 men.",
      "Monaghan’s two goals kept them in front for long spells, but Louth scored the final four points to win by three. It is the county’s first semi-final since the All-Ireland winning year of 1957.",
    ],
  },
  {
    id: "first-championship-win-over-armagh",
    title: "Mulroy goal earns first championship win over Armagh",
    category: "Senior Intercounty Football",
    date: "2026-06-14",
    image: "/images/news/armagh.jpg",
    caption: "Louth celebrate with supporters in Inniskeen. Photo: Louth GAA",
    summary:
      "A late long-range goal from the captain gave Louth a 2-20 to 2-19 win in Inniskeen.",
    body: [
      "Louth beat Armagh in the championship for the first time, winning 2-20 to 2-19 in Inniskeen.",
      "Sam Mulroy scored the decisive goal from long range in the closing stages and finished with 1-4. Dara McDonnell also hit the net on his way to 1-3.",
      "The result came two weeks after a 4-18 to 1-24 win over Dublin, Louth’s first over the capital in the championship since 1973.",
    ],
  },
  {
    id: "u20-leinster-final-kildare",
    title: "U20s fall just short in Leinster final",
    category: "Juvenile",
    date: "2026-05-06",
    image: "/images/news/u20-final.jpg",
    caption: "Louth and Kildare in the U20 final at Parnell Park. Photo: Piaras Ó Mídheach / Sportsfile",
    summary:
      "Kildare edged a dramatic final 0-23 to 1-18 at Parnell Park to deny Louth back-to-back titles.",
    body: [
      "Louth’s hopes of retaining the Leinster U20 title ended with a 0-23 to 1-18 defeat to Kildare at Parnell Park.",
      "Fergal Reel’s side were in a third Leinster final in a row, having beaten Westmeath, Dublin and Longford on the way.",
      "There were two points in it at the finish.",
    ],
  },
  {
    id: "nicky-rackard-cup-opening-win",
    title: "Hurlers open Nicky Rackard Cup with a win",
    category: "Hurling",
    date: "2026-04-11",
    image: "/images/news/nicky-rackard.jpg",
    caption: "Louth in Nicky Rackard Cup action against Fermanagh. Photo: Louth GAA",
    summary:
      "Conor Clancy saved a penalty as 14-man Louth beat Fermanagh 1-16 to 0-15.",
    body: [
      "Louth’s senior hurlers began the Nicky Rackard Cup with a 1-16 to 0-15 victory over Fermanagh.",
      "Goalkeeper and captain Conor Clancy saved a penalty, and Louth saw the match out with 14 men.",
      "Conor Murphy scored the goal and Darren Geoghegan finished with 0-8.",
    ],
  },
  {
    id: "minors-late-win-over-meath",
    title: "Maguire two-pointer wins it for Louth minors",
    category: "Juvenile",
    date: "2026-03-27",
    image: "/images/news/minor-meath.jpg",
    caption: "Louth minors under the lights against Meath in Skryne. Photo: Louth GAA",
    summary:
      "Pauric Maguire’s late score gave the minors a 0-14 to 2-7 win over Meath in Skryne.",
    body: [
      "Louth’s minor footballers beat Meath 0-14 to 2-7 in Skryne, thanks to a two-pointer from Pauric Maguire in the closing minutes.",
      "Meath’s two goals had put them in a strong position, but Louth kept taking their points and were rewarded at the end.",
      "Eamon McEneaney’s side went on to reach the Leinster semi-final, where they lost to Kildare in Hunterstown.",
    ],
  },
  {
    id: "derry-beaten-in-ardee",
    title: "Louth beat Derry to keep Ardee a fortress",
    category: "Senior Intercounty Football",
    date: "2026-03-14",
    image: "/images/news/derry.jpg",
    caption: "Niall McDonnell celebrates in Ardee. Photo: Louth GAA",
    summary:
      "A Sam Mulroy penalty and a Niall McDonnell penalty save were key in a 1-19 to 0-18 league win.",
    body: [
      "Louth beat Derry 1-19 to 0-18 at DEFY Páirc Mhuire in Division 2 of the National Football League.",
      "Sam Mulroy scored from the penalty spot, and goalkeeper Niall McDonnell saved a penalty at the other end.",
      "Louth finished the campaign with five wins from seven, one place outside the promotion spots.",
    ],
  },
  {
    id: "cosgrave-goals-beat-fermanagh",
    title: "Debutant Cosgrave hits two goals in Enniskillen",
    category: "Hurling",
    date: "2026-02-10",
    image: "/images/news/fermanagh-league.jpg",
    caption: "The Louth hurlers line up before throw-in. Photo: Louth GAA",
    summary:
      "Louth beat Fermanagh 3-20 to 2-19 at Brewster Park for a second win in Division 3.",
    body: [
      "Andrew Cosgrave scored 2-2 as Louth beat Fermanagh 3-20 to 2-19 at Brewster Park in the National Hurling League.",
      "Early goals from Cosgrave and Ciarán McKelvey put Louth in control, and they led 2-11 to 0-13 at the break.",
      "Fermanagh came back into it after half-time, but a strong finish gave Louth their second win of the campaign.",
    ],
  },
];

const months = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

export function formatNewsDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return `${day} ${months[month - 1]} ${year}`;
}
