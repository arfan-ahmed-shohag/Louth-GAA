export type Slide = { image: string; caption: string };
export type Era = { title: string; years: string; text: string[]; slides?: Slide[] };

/** Written from The GAA in Louth (Fr John Mulligan) and Wikipedia. */
export const eras: Era[] = [
  {
    title: "Beginnings",
    years: "1712 to 1908",
    text: [
      "Football has deep roots in the county. A match between Louth and Meath at Slane was recorded in 1712, more than 170 years before the GAA was founded.",
      "Dundalk Young Irelands carried the Louth name in the first All-Ireland football final, played at Beech Hill on 29 April 1888 for the 1887 championship. They lost to Limerick Commercials.",
      "Several of today’s clubs date from those years, among them Young Irelands (1884), Dowdallshill (1886), Cooley Kickhams (1887) and Dreadnots (1887).",
    ],
  },
  {
    title: "The first All-Irelands",
    years: "1909 to 1913",
    text: [
      "Louth won a first Leinster title in 1909 and reached the All-Ireland final. A year later they were champions of Ireland, awarded the 1910 title when Kerry refused to travel.",
      "They won it on the field in 1912, taking a second All-Ireland in three seasons.",
      "In 1913 Louth prepared for the Croke Memorial final with organised collective training in Dundalk, an unusual step at the time.",
    ],
  },
  {
    title: "Underage and junior success",
    years: "1925 to 1944",
    text: [
      "The county won All-Ireland junior titles in 1925, 1932 and 1934, and All-Ireland minor titles in 1936 and 1940.",
      "Leinster senior football returned to Louth in 1943, ending a wait of 31 years. In 1944 Jim Thornton captained Leinster to the Railway Cup.",
    ],
  },
  {
    title: "The golden years",
    years: "1945 to 1957",
    text: [
      "Louth and Meath met 13 times in the championship between 1945 and 1953. The 1951 replay drew 42,858 people.",
      "Leinster titles followed in 1948, 1950 and 1953. Louth reached the 1950 All-Ireland final and lost to Mayo.",
      "In 1957 Louth beat Cork to win a third All-Ireland. Captain Dermot O’Brien lifted the Sam Maguire after a late Seán Cunningham goal. Louth wore the green of Leinster that day.",
    ],
    slides: [
      { image: "/images/history/1957.jpg", caption: "The Louth team of 1957, All-Ireland champions" },
    ],
  },
  {
    title: "Holding on",
    years: "1958 to 2009",
    text: [
      "Louth won the All-Ireland junior title in 1961, the O’Byrne Cup in 1963, 1980, 1990 and 2009, and Leinster under-21 titles in 1970, 1978 and 1981.",
      "Louth won the first All-Ireland qualifier ever played, against Tipperary in 2001, and added the Tommy Murphy Cup in 2006.",
      "The hurlers had their own run, with four Division 3 league titles in a row from 1967 to 1970 and All-Ireland junior titles in 1976 and 1977.",
    ],
  },
  {
    title: "A new crest and a hard lesson",
    years: "2010 to 2019",
    text: [
      "The county adopted its current crest, based on St Brigid’s cross, in 2010.",
      "That July Louth played in a first Leinster final for 50 years. Meath won it with a late goal that should not have stood, and the match is still talked about.",
      "Promotions in 2016 and 2017 followed, and the hurlers won the Lory Meagher Cup in 2016.",
    ],
  },
  {
    title: "Back at the top table",
    years: "2020 to today",
    text: [
      "Mickey Harte took charge ahead of the 2021 season and led Louth from Division 4 to Division 2. Ger Brennan guided the team to the 2024 All-Ireland quarter-final.",
      "On 11 May 2025 Louth beat Meath 3-14 to 1-18 to win the Leinster title, the first in 68 years. The under-20s won Leinster the same season.",
      "Under Gavin Devlin, Louth beat Dublin, Armagh and Monaghan in 2026 to reach a first All-Ireland semi-final since 1957.",
    ],
    slides: [
      { image: "/images/history/2025-cup.jpg", caption: "Sam Mulroy lifts the Delaney Cup, May 2025" },
      { image: "/images/history/2025-crowd.jpg", caption: "Louth supporters and players celebrate the 2025 Leinster title" },
      { image: "/images/news/derry.jpg", caption: "Niall McDonnell after the 2026 league win over Derry" },
      { image: "/images/news/monaghan-quarter-final.jpg", caption: "All-Ireland quarter-final win over Monaghan, June 2026" },
      { image: "/images/site/croke-park.jpg", caption: "Louth at Croke Park, summer 2026" },
      { image: "/images/news/mayo-semi-final.jpg", caption: "Ciarán Downey in the 2026 All-Ireland semi-final" },
      { image: "/images/site/stadium.jpg", caption: "Design image of the new county stadium in Dundalk" },
    ],
  },
];

export type Honour = { competition: string; count: number; years: string };

export const footballHonours: Honour[] = [
  { competition: "All-Ireland Senior Football Championship", count: 3, years: "1910, 1912, 1957" },
  { competition: "Leinster Senior Football Championship", count: 9, years: "1909, 1910, 1912, 1943, 1948, 1950, 1953, 1957, 2025" },
  { competition: "National Football League, Division 2", count: 3, years: "1997, 2000, 2006" },
  { competition: "National Football League, Division 3", count: 4, years: "1983, 1988, 2011, 2022" },
  { competition: "National Football League, Division 4", count: 2, years: "2016, 2021 (shared)" },
  { competition: "Tommy Murphy Cup", count: 1, years: "2006" },
  { competition: "All-Ireland Senior B Football Championship", count: 1, years: "1997" },
  { competition: "O’Byrne Cup", count: 4, years: "1963, 1980, 1990, 2009" },
  { competition: "O’Byrne Shield", count: 1, years: "2024" },
  { competition: "All-Ireland Junior Football Championship", count: 4, years: "1925, 1932, 1934, 1961" },
  { competition: "Leinster Junior Football Championship", count: 12, years: "1910, 1912, 1925, 1928, 1932, 1934, 1946, 1957, 1961, 1966, 2009, 2010" },
  { competition: "Leinster Under 20/21 Football Championship", count: 4, years: "1970, 1978, 1981, 2025" },
  { competition: "All-Ireland Minor Football Championship", count: 2, years: "1936, 1940" },
  { competition: "Leinster Minor Football Championship", count: 8, years: "1931, 1935, 1936, 1940, 1941, 1942, 1951, 1953" },
  { competition: "Gerry Reilly Cup", count: 2, years: "2022, 2025" },
];

export const hurlingHonours: Honour[] = [
  { competition: "Lory Meagher Cup", count: 3, years: "2016, 2020, 2022" },
  { competition: "National Hurling League, Division 3", count: 6, years: "1967, 1968, 1969, 1970, 2000, 2008" },
  { competition: "National Hurling League, Division 3B", count: 1, years: "2021" },
  { competition: "National Hurling League, Division 4", count: 3, years: "1985, 1994, 2025" },
  { competition: "All-Ireland Junior Hurling Championship", count: 2, years: "1976, 1977" },
  { competition: "Leinster Junior Hurling Championship", count: 3, years: "1968, 1969, 1973" },
];
