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
  /** Match or event details, shown beside the story: [label, value]. */
  facts: [string, string][];
  /** Paragraphs, with subheadings between them. */
  body: (string | { heading: string })[];
  /** The Louth team, only where a report lists it in full. */
  lineup?: string;
  /** Shown in the homepage hero. */
  featured?: boolean;
  /** Where the player stands in a featured photo, left to right, so phones crop around them. */
  phoneFocus?: string;
  /** Enlarges a featured photo on phones to trim empty space above the player. */
  phoneZoom?: number;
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
    facts: [
      ["Competition", "CTI Intermediate Football Championship final"],
      ["Result", "Stabannon Parnells 0-13, St Bride’s 0-11"],
      ["Venue", "The Grove, Castlebellingham"],
    ],
    body: [
      "Stabannon Parnells are intermediate champions after a 0-13 to 0-11 win over St Bride’s at The Grove, Castlebellingham. Substitute Charlie McBride kicked the two-pointer that turned a tight final, and Conor Clinton added the point that sealed it.",
      "The win brings the Séamus Flood Cup to Stabannon a year after they lost the 2025 final to Hunterstown Rovers.",
      { heading: "Nothing between them at half-time" },
      "Dylan Shevlin and Colm Giggins had Stabannon two points up early on. Kieran McArdle answered with a two-point free for St Bride’s, and the Knockbridge side grew into the game from there.",
      "Senan Hoey and Bernard Laverty both scored before Sean Marry landed a two-pointer from the stand side to put St Bride’s three ahead. Stabannon did not panic. Sean Reynolds, Harry Butterly and Ryan Shevlin all found the target, and the teams went in level at 0-6 each.",
      { heading: "A nervy second half" },
      "Butterly and Ryan Shevlin gave Stabannon a two-point lead after the restart, but two Marry frees had the sides level again by the 42nd minute.",
      "Possession was given away at both ends as the tension rose. Giggins put Stabannon in front, Donal McArdle levelled, and a Kieran McArdle free then gave Eamonn O’Neill’s St Bride’s the lead. Richard Rogers made it 0-10 apiece in the 53rd minute.",
      { heading: "McBride makes the difference" },
      "With the final there to be won, McBride struck from distance. His two-pointer swung the match Stabannon’s way for good, and Clinton’s late point settled it.",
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
    facts: [
      ["Competition", "Louth Senior Hurling League final"],
      ["Result", "St Fechin’s beat Naomh Moninne by two points"],
      ["Half-time", "St Fechin’s 2-7, Naomh Moninne 1-7"],
      ["Venue", "Louth GAA Training Centre, Darver"],
    ],
    body: [
      "St Fechin’s closed their season with a fourth trophy, beating Naomh Moninne by two points in the Louth Senior Hurling League final at Darver.",
      "The Termonfeckin club scored three goals on the night, two of them from Ronan Hackett, and needed every one against a Moninne side that stayed in the contest to the end.",
      { heading: "Hackett strikes twice" },
      "Darren Geoghegan opened the scoring for Moninne and David Stephenson replied for St Fechin’s. Geoghegan and Mark Gahan kept the Dundalk side ticking over before Hackett found the net for the first time.",
      "Conor Murphy hit back with a goal for Moninne, and Thomas O’Dwyer added a point. Hackett’s second goal restored the cushion. With Paddy Lynch accurate from frees and Sean Kerrisk on target from play, St Fechin’s led 2-7 to 1-7 at the break.",
      { heading: "O’Gorman adds a third" },
      "St Fechin’s scored first after half-time, and Darragh O’Gorman then got their third goal to give them breathing space.",
      "Moninne would not go away. They cut the gap to two points by the finish, but St Fechin’s held out to complete the quadruple.",
      { heading: "A rivalry that ran all summer" },
      "The clubs had already met in the Senior Hurling Championship semi-final in July, when Naomh Moninne won 2-23 to 1-19 at Dowdallshill.",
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
    facts: [
      ["Competition", "Anchor Tours Senior Football Championship semi-final"],
      ["Result", "St Mochta’s 1-21, St Joseph’s 0-8"],
      ["Half-time", "St Mochta’s 1-11, St Joseph’s 0-4"],
      ["Venue", "Páirc Naomh Bríd, Dowdallshill"],
    ],
    body: [
      "St Mochta’s are into the Senior Football Championship final after a commanding 1-21 to 0-8 win over St Joseph’s at Dowdallshill.",
      "Kevin McClorey’s side were stronger in every part of the pitch. Declan Byrne, Gerry Garland, Ben Goss Kieran and Danny Kindlon all stood out as the Louth Village men won by 16 points.",
      { heading: "Joes start well, then fade" },
      "Oisín McGuinness had St Joseph’s in front twice in the early minutes. Kindlon, Shane Lennon and Darren McMahon soon had St Mochta’s moving, and Garland landed a two-pointer in the 14th minute.",
      "The goal came ten minutes later. Aaron Gray stopped Lennon’s shot, but Goss Kieran was first to the rebound. By half-time the gap was ten points.",
      "St Joseph’s had reached this stage the hard way. Wayne McKeever’s team needed a replay and extra-time to get past Cooley Kickhams, and it was their third championship weekend in a row.",
      { heading: "No way back" },
      "Garland opened the second half with another two-pointer, and Jamie Farrell, Ciaran Byrne and Lennon all added to the lead. It was 1-18 to 0-5 midway through the half.",
      "David Kieran, Rory McLoughlin and Craig Doherty scored for St Joseph’s, but Declan Byrne had the best score of the evening, a two-pointer from the sideline in the 54th minute.",
      { heading: "The final" },
      "Newtown Blues were waiting in the decider. It went to a replay, and the Drogheda club won the Joe Ward Cup for the 24th time.",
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
    facts: [
      ["Event", "M. Donnelly All-Ireland Poc Fada finals"],
      ["Course", "Annaverna Mountain, Cooley Peninsula"],
      ["Competitors", "27, across four competitions"],
      ["Louth entrants", "Darren Geoghegan and Maedbh Thornton"],
    ],
    body: [
      "The M. Donnelly All-Ireland Poc Fada finals are back on Annaverna Mountain tomorrow, with 27 competitors chasing titles in one of the most unusual events in Gaelic games.",
      "There are four competitions: senior hurling, senior camogie, under-16 hurling and under-16 camogie. The aim is to cover the mountain course in as few strikes of the sliotar as possible.",
      { heading: "Louth hopes on home ground" },
      "Darren Geoghegan and Maedbh Thornton represent Louth, and both will have local support along the course.",
      "The defending senior champions have returned to protect their titles. Colin Ryan of Limerick is back in the hurling, and Molly Lynch of Cork in the camogie.",
      { heading: "In the footsteps of Cú Chulainn" },
      "The idea comes from legend. The young Setanta, later known as Cú Chulainn, is said to have crossed the Cooley Mountains striking his sliotar ahead of him and running to catch it before it touched the ground.",
      "Fr Pól Mac Seáin and a group of local volunteers turned that story into a competition in 1960. It now draws competitors from every province, and hundreds of spectators walk the mountain to watch.",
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
    facts: [
      ["Competition", "Louth Senior Hurling Championship semi-final"],
      ["Result", "Naomh Moninne 2-23, St Fechin’s 1-19"],
      ["Half-time", "Naomh Moninne 1-15, St Fechin’s 1-10"],
      ["Top scorers", "Darren Geoghegan 0-14, Paddy Lynch 0-11, Conor Murphy 2-3"],
      ["Venue", "Dowdallshill"],
    ],
    body: [
      "Naomh Moninne are through to the Louth Senior Hurling Championship final after a 2-23 to 1-19 win over St Fechin’s at Dowdallshill on Thursday evening.",
      "Three forwards lit up an open game. Darren Geoghegan scored 0-14 and Conor Murphy 2-3 for the winners, while Paddy Lynch finished with 0-11 for St Fechin’s.",
      { heading: "Murphy’s early goal" },
      "Geoghegan opened the scoring from a 65 in the second minute, and Lynch answered at once with a sideline cut. Two minutes later Murphy finished a well-worked move to the net.",
      "David Stephenson, Lynch and Darragh Stone kept St Fechin’s close, but Moninne had scorers all over the field. Mark Gahan, Sean Magill, Thomas O’Dwyer and Murphy all pointed from play.",
      "Ronan Hackett gave St Fechin’s hope with a goal just before the break. Geoghegan replied straight away, and Moninne led 1-15 to 1-10 at half-time.",
      { heading: "Quick thinking seals it" },
      "The second half followed the same pattern. Ciaran Brennan and Ryan Walsh scored for St Fechin’s and Lynch kept punishing fouls, but they could not close the gap.",
      "The decisive moment came late on. Geoghegan took a quick free, found Murphy, and he burst through the defence to score his second goal.",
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
    phoneFocus: "89%",
    phoneZoom: 1.25,
    facts: [
      ["Club", "Naomh Máirtín"],
      ["Debut", "O’Byrne Cup v Meath, 2017"],
      ["Scoring record", "33-474 (573 points)"],
      ["Captain since", "2021"],
      ["Honours", "Leinster SFC 2025, NFL Division 3 2022, NFL Division 4 2021, All-Star 2025"],
    ],
    body: [
      "Louth captain Sam Mulroy made his 100th senior appearance for the county in last weekend’s All-Ireland semi-final against Mayo at Croke Park.",
      "The Naomh Máirtín forward has scored 33-474 in that time, a total of 573 points, and has been at the centre of one of the best periods in Louth’s modern history.",
      { heading: "From the O’Byrne Cup to Croke Park" },
      "Mulroy made his debut against Meath in the 2017 O’Byrne Cup and played his first championship match later that year, against Wicklow.",
      "His 25th appearance came against Tipperary in the league in 2020, and his 50th against Derry in 2023. Number 75 was the 2024 All-Ireland quarter-final against Donegal.",
      "He has played under six managers: Colin Kelly, Pete McGrath, Wayne Kierans, Mickey Harte, Ger Brennan and Gavin Devlin.",
      { heading: "A captain who delivered" },
      "Harte named him captain ahead of the 2021 season. Louth won Division 4 that year and Division 3 the next, then reached three Leinster finals in a row.",
      "The third of those brought the biggest prize. Louth beat Meath in the 2025 final, and Mulroy lifted the Delaney Cup.",
      "He was nominated for an All-Star in 2024 and won one in 2025. This summer he added another famous moment, the late goal that beat Armagh in Inniskeen.",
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
    phoneFocus: "45%",
    facts: [
      ["Competition", "All-Ireland Senior Football Championship semi-final"],
      ["Result", "Mayo 3-23, Louth 0-15"],
      ["Half-time", "Mayo 2-9, Louth 0-11"],
      ["Louth scorers", "Ciarán Downey 0-6, Conor Grimes 0-4, Sam Mulroy 0-2, Dara McDonnell, Tommy Durnin and Ciarán Keenan 0-1 each"],
      ["Referee", "David Coldrick (Meath)"],
      ["Venue", "Croke Park"],
    ],
    body: [
      "Louth’s championship is over after a 3-23 to 0-15 defeat to Mayo in the All-Ireland semi-final at Croke Park.",
      "Gavin Devlin’s side were level late in the first half, but Mayo scored 2-7 without reply either side of the break. Ciarán Downey was Louth’s best player on the day and finished with 0-6.",
      { heading: "Level with half-time in sight" },
      "Dara McDonnell got Louth off the mark before Ryan O’Donoghue scored Mayo’s first goal in the sixth minute. Louth answered well. Two-pointers from Downey and Sam Mulroy helped them into a 0-7 to 1-2 lead.",
      "Mayo moved ahead again, only for Conor Grimes to bring the sides level with a point and then a two-pointer. The next few minutes hurt Louth. Paul Towey pointed and Darragh Beirne got a second Mayo goal, and it was 2-9 to 0-11 at the interval.",
      { heading: "Mayo pull clear" },
      "Louth went 28 minutes without a score as Mayo took control. Conor Loftus came off the bench to score the third goal, and the lead was soon 13 points.",
      "Downey ended the wait with a point and later added a two-pointer. Tommy Durnin also scored after coming on, but O’Donoghue closed out the win and ended with 1-11.",
      { heading: "A summer to remember" },
      "Louth beat Dublin, Armagh and Monaghan to reach the last four for the first time since 1957. The win over Dublin was their first over the capital in the championship since 1973, and they had never before beaten Armagh in the championship.",
    ],
    lineup:
      "Niall McDonnell; Emmet Carolan, Donal McKenny, Daire Nally; Conall McKeever, Dara McDonnell, Craig Lennon; Conor Early, James Maguire; Kieran McArdle, Sam Mulroy, Conor Grimes; Ciarán Keenan, Ciarán Downey, Ryan Burns. Subs: Tadhg McDonnell for Lennon, Ciarán Byrne for Keenan, Tommy Durnin for Maguire, Conall McCaul for Grimes, Anthony Williams for McKeever.",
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
    phoneFocus: "20%",
    facts: [
      ["Competition", "All-Ireland Senior Football Championship quarter-final"],
      ["Result", "Louth 0-27, Monaghan 2-18"],
      ["Sent off", "Seán Callaghan (Louth), 8 minutes"],
      ["Referee", "Seán Hurson"],
      ["Venue", "Croke Park"],
    ],
    body: [
      "Louth are into the All-Ireland semi-finals after a 0-27 to 2-18 win over Monaghan at Croke Park.",
      "They did it the hard way. Midfielder Seán Callaghan was sent off in the eighth minute, and Louth played the rest of the match with 14 men. They still found the last four points of the game to win by three.",
      { heading: "An early setback" },
      "Callaghan was shown a straight red card for a high challenge on Oisín McGorman. Monaghan had their own problem before throw-in, with goalkeeper Rory Beggan ruled out through injury. Jamie Mooney, who captained their under-20s this season, took his place.",
      "Monaghan led 1-7 to 0-7 after 27 minutes, but they did not make the extra man count. Louth began to win Mooney’s kick-outs before the break and took four scores in a row, including a two-pointer from Ciarán Downey.",
      { heading: "The bench finishes the job" },
      "The second half stayed close, and Louth’s replacements decided it. Tadhg McDonnell and Ciarán Byrne came on to score three points each, and they shared the closing four points with Ryan Burns.",
      "Captain Sam Mulroy led from the front again, with Craig Lennon, Dara McDonnell and James Maguire also playing leading parts.",
      { heading: "First semi-final since 1957" },
      "Louth last reached this stage in 1957, the year they won the All-Ireland. They go back to Croke Park in July to face Mayo.",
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
    facts: [
      ["Competition", "All-Ireland Senior Football Championship, round 2"],
      ["Result", "Louth 2-20, Armagh 2-19"],
      ["Half-time", "Louth 0-14, Armagh 1-9"],
      ["Louth goals", "Sam Mulroy, Dara McDonnell"],
      ["Venue", "Grattan Park, Inniskeen"],
    ],
    body: [
      "Louth beat Armagh in the championship for the first time, winning 2-20 to 2-19 in Inniskeen with almost the last kick of the match.",
      "They were two points down with time nearly up when Sam Mulroy tried his luck from close to 50 metres. The ball dropped into the square, beat goalkeeper Ethan Rafferty and ended up in the net. The win puts Louth straight into the All-Ireland quarter-finals.",
      { heading: "Louth recover from a poor start" },
      "Armagh, the Ulster champions, had a goal inside two minutes through Gareth Murphy and led 1-5 to 0-3 after the first quarter.",
      "Louth steadied themselves. Seán Callaghan and James Maguire got on top at midfield, and Mulroy, Dara McDonnell, Conor Grimes and Maguire all scored. Ciarán Downey wove through traffic for one of the points of the half, and Mulroy cleared a goal-bound shot off the line.",
      "By half-time Louth had turned it around and led 0-14 to 1-9.",
      { heading: "Armagh hit back" },
      "Oisín Conaty’s goal brought Armagh level after the restart. More than once they went three clear, with Ross McQuillan, Darragh McMullan and Jarlath Óg Burns among the scorers.",
      "Downey won a late free and Mulroy converted it to cut the gap. Then came the shot that settled it. Mulroy finished with 1-4 and McDonnell with 1-3 from play.",
      { heading: "Two big wins in two weeks" },
      "The result follows a 4-18 to 1-24 win over Dublin at Croke Park, Louth’s first over the capital in the championship since 1973. They were six points down at half-time that day before two quick goals from Maguire changed the game.",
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
    facts: [
      ["Competition", "Dalata Leinster Under 20 Football Championship final"],
      ["Result", "Kildare 0-23, Louth 1-18"],
      ["Louth scorers", "Adam Gillespie 1-4, Tiernan Markey 0-5, Tony McDonnell 0-3, Shane Lennon 0-3, Pearse Grimes Murphy 0-2, Keelin Martin 0-1"],
      ["Referee", "Seamus Farrelly (Dublin)"],
      ["Venue", "Parnell Park, Dublin"],
    ],
    body: [
      "Louth’s hopes of retaining the Leinster U20 title ended with a 0-23 to 1-18 defeat to Kildare at Parnell Park.",
      "Fergal Reel’s side led by two points going into the closing minutes, but Kildare scored the last four points of the game to win their first title at the grade in three years.",
      { heading: "Gillespie goal lifts Louth" },
      "Kildare had the better of the opening ten minutes. The match turned when Louth survived a dangerous attack, broke upfield and scored a goal through Adam Gillespie.",
      "Two-pointers from Gillespie and goalkeeper Tiernan Markey helped stretch the lead to five. Kildare replied with two-pointers of their own and were in front by half-time.",
      { heading: "Level again and again" },
      "The teams were level eight times in the second half. Markey kept scoring from distance, and Tony McDonnell’s two-pointer put Louth 1-18 to 0-19 ahead late on.",
      "It was not enough. Ronan Kelly scored twice in the final spell and ended with 0-7, and Calum Keaveny and Jimmy Lynch got the other late points.",
      { heading: "A strong campaign" },
      "Eleven of the starting team had also started the 2025 All-Ireland final. Louth began their defence with a 3-13 to 2-5 win over Westmeath in Mullingar and beat Dublin 2-13 to 1-13 at Parnell Park two days later.",
    ],
    lineup:
      "Tiernan Markey; Padraic Tinnelly, Cormac McKeown, Daniel Craven; Keelin Martin, Micheál Reid, Tadhg Devaney; Colm Hackett, Shane Lennon; Conor McGinty, Conor MacCríosta, Pearse Grimes Murphy; Adam Gillespie, Sean Flynn, Tony McDonnell. Sub: Andrew O’Reilly for Hackett.",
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
    facts: [
      ["Competition", "Nicky Rackard Cup, round 1"],
      ["Result", "Louth 1-16, Fermanagh 0-15"],
      ["Half-time", "Louth 0-8, Fermanagh 0-7"],
      ["Louth scorers", "Darren Geoghegan 0-8, Conor Murphy 1-2, Ciarán McKelvey 0-3, Sean Flynn 0-2, Michael O’Shea 0-1"],
      ["Venue", "Dowdallshill"],
    ],
    body: [
      "Louth’s senior hurlers began the Nicky Rackard Cup with a 1-16 to 0-15 victory over Fermanagh, despite playing the second half with 14 men.",
      "Goalkeeper Conor Clancy saved a first-half penalty and Conor Murphy scored the only goal of the match after the break.",
      { heading: "Clancy to the rescue" },
      "Darren Geoghegan opened the scoring from a free. Sean Flynn hit two early points, and Murphy, Michael O’Shea and Ciarán McKelvey also got on the board.",
      "Fermanagh had a chance to take over when they were awarded a penalty, but Clancy kept it out. Louth then lost O’Shea to a second yellow card before half-time and went in just a point ahead, 0-8 to 0-7.",
      { heading: "Murphy’s goal decides it" },
      "A man down, Louth started the second half well. McKelvey and Geoghegan extended the lead, and Murphy finished coolly for the goal that gave them control.",
      "Fermanagh stayed in touch, but Geoghegan’s frees kept them at arm’s length. He ended with 0-8, six of them from placed balls, and his late scores made sure of a four-point win.",
    ],
    lineup:
      "Conor Clancy; Stephen Kettle, Aaron McGuinness, Sean Hodgins; Peter Fortune, Michael O’Shea, John Casey; Darren Geoghegan, Mark Gahan; Conor Murphy, Sean Flynn, Seaghan Connelly; Ciarán McKelvey, Andrew Le Touche Cosgrave, Fionn Cumiskey. Subs: Thomas McCreesh for Cumiskey, Sean Magill for Gahan, James Costello for McKelvey.",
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
    facts: [
      ["Competition", "Electric Ireland Leinster Minor Football Championship, round 1"],
      ["Result", "Louth 0-14, Meath 2-7"],
      ["Half-time", "Louth 0-7, Meath 0-5"],
      ["Louth scorers", "Pauric Maguire 0-5, Connell Kelly 0-2, Cillian Duff 0-2, Conor Marron, Joseph Lynch, Brian O’Neill, Rian McDonnell and Mark Smith 0-1 each"],
      ["Referee", "Seamus Farrelly (Dublin)"],
      ["Venue", "Skryne"],
    ],
    body: [
      "Louth’s minor footballers opened their Leinster championship with a one-point win over Meath in Skryne, thanks to a two-pointer from Pauric Maguire in the closing minutes.",
      "Meath scored two goals in the second half and led going into the final stretch, but Louth kept their nerve to win 0-14 to 2-7.",
      { heading: "Louth ahead at the break" },
      "Rian McDonnell scored inside the first minute, and Conor Marron and Connell Kelly kept Louth in front. Maguire’s first two-pointer stretched the lead before Cormac Walsh replied in kind to level it.",
      "Cillian Duff and Brian O’Neill finished the half strongly, and Louth went in 0-7 to 0-5 up.",
      { heading: "Walsh’s goals turn the game" },
      "Walsh had the ball in the net two minutes after the restart. Joseph Lynch, substitute Mark Smith and Kelly got Louth back ahead, and Duff finished off a good team move.",
      "Walsh struck again in the 48th minute, and Meath were a point up as the game entered its last quarter.",
      { heading: "Maguire from distance" },
      "Maguire levelled from a free, only for Meath to edge in front once more. With time running out he found the range from long distance, and Louth saw out the closing minutes.",
      "Eamon McEneaney’s side went on to reach the Leinster semi-final, where they lost to Kildare in Hunterstown.",
    ],
    lineup:
      "Aaron O’Donoghue; Matthew Kieran, Jack Ruane, Oliver Walsh; Finn McEneaney, Calvin Winters, Conor Marron; Tadhg McDonnell, Ronan Duggan; Pauric Maguire, Connell Kelly, Joseph Lynch; Brian O’Neill, Cillian Duff, Rian McDonnell. Subs: Mark Smith for Duggan, Cillian McDonnell for R. McDonnell, Anthony Traynor for F. McEneaney, Tadhg Rooney for Duff.",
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
    facts: [
      ["Competition", "Allianz National Football League, Division 2, round 6"],
      ["Result", "Louth 1-19, Derry 0-18"],
      ["Half-time", "Louth 1-8, Derry 0-4"],
      ["Venue", "DEFY Páirc Mhuire, Ardee"],
    ],
    body: [
      "Louth beat Derry 1-19 to 0-18 at DEFY Páirc Mhuire in Division 2 of the National Football League.",
      "Sam Mulroy scored from the penalty spot in the first half, and goalkeeper Niall McDonnell saved a penalty in the second, as Louth held off a Derry comeback to win by four points.",
      { heading: "Penalty sets the tone" },
      "Dara McDonnell opened the scoring with a two-pointer after a cautious start. The goal came when a long Mulroy free dropped short. Kieran McArdle got to it first and was brought down, and Mulroy waited for goalkeeper Shea McGuckin to move before rolling in the penalty.",
      "Paul Matthews landed a two-pointer on 20 minutes, and Conall McCaul finished a neat exchange with Mulroy to make it 1-5 to 0-2. Mulroy closed the half with a two-pointer off the outside of his boot, and Louth led 1-8 to 0-4.",
      { heading: "McDonnell’s big save" },
      "Derry came out with more purpose after the break. Tadhg McDonnell was sent on for James Maguire on 42 minutes and made an instant impact, scoring a point and then a two-pointer into a stiff breeze.",
      "Derry were then given a penalty for a challenge on Shane McGuigan. McGuigan took it himself, and Niall McDonnell dived low to his right to save. Dara McDonnell went straight up the other end to score.",
      { heading: "A tense finish" },
      "Three Derry points in a row cut the gap to three. Mulroy and McArdle answered, and Conor Branigan went close to a second goal with a shot that flew just over the bar.",
      "A late Derry two-pointer kept the crowd on edge until Mulroy set up Sean Reynolds for the insurance score. Louth went on to finish the campaign with five wins from seven, one place outside the promotion spots.",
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
    facts: [
      ["Competition", "Allianz National Hurling League, Division 3, round 3"],
      ["Result", "Louth 3-20, Fermanagh 2-19"],
      ["Half-time", "Louth 2-11, Fermanagh 0-13"],
      ["Louth goals", "Andrew Cosgrave 2, Ciarán McKelvey"],
      ["Venue", "Brewster Park, Enniskillen"],
    ],
    body: [
      "Andrew Cosgrave scored 2-2 on his debut as Louth beat Fermanagh 3-20 to 2-19 at Brewster Park in the National Hurling League.",
      "The forward relocated from Limerick recently. His goals gave Louth their second win of the Division 3 campaign, a week after a home defeat to Tyrone.",
      { heading: "Louth start fast" },
      "Early goals from Cosgrave and Ciarán McKelvey put Louth in control. Darren Geoghegan was sharp from placed balls, and Sean Flynn was lively around midfield.",
      "Seán Corrigan and Dannan McKeogh got Fermanagh going, but Louth still led 2-11 to 0-13 at the break.",
      { heading: "Fermanagh push them to the end" },
      "The game opened up in the second half, with scores at both ends. Substitute Dylan Bannon got a goal for the home side, and Fermanagh stayed in the hunt.",
      "Louth kept going to Cosgrave, whose strength troubled the home defence throughout, and McKelvey scored from play and from frees. A strong finish saw them home by four points.",
      { heading: "Two wins from three" },
      "Louth had opened the league with a 1-20 to 1-15 win over Armagh at the Athletic Grounds.",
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
