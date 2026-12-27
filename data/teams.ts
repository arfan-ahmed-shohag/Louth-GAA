export type Player = {
  name: string;
  club: string;
  number?: number;
  captain?: boolean;
  image?: string;
};

export type Team = {
  slug: string;
  name: string;
  /** Photo on the team card. */
  image: string;
  /** Photo behind the squad page title. */
  hero: string;
  /** Keeps heads in view, see `focus` in PageHero. */
  heroFocus: number;
  season: string;
  management: string;
  players: Player[];
};

/** A photo at /images/players/<file>.jpg, taken from the official 2026 panel posts. */
const withPhoto = (name: string, club: string, file: string, captain?: boolean): Player => ({
  name,
  club,
  image: `/images/players/${file}.jpg`,
  captain,
});

const numbered = (number: number, name: string, club: string, captain?: boolean): Player => ({
  number,
  name,
  club,
  captain,
});

export const teams: Team[] = [
  {
    slug: "senior-football",
    name: "Senior Football",
    image: "/images/news/mayo-semi-final.jpg",
    hero: "/images/site/croke-park.jpg",
    heroFocus: 5,
    season: "2026 championship panel",
    management: "Manager: Gavin Devlin. Assistant manager: Peter Dooley.",
    players: [
      // Numbers: team named for the All-Ireland semi-final v Mayo, 11 July 2026.
      { ...withPhoto("Niall McDonnell", "St Fechin’s", "niall-mcdonnell"), number: 1 },
      { ...withPhoto("Emmet Carolan", "Newtown Blues", "emmet-carolan"), number: 2 },
      { ...withPhoto("Donal McKenny", "St Mary’s, Ardee", "donal-mckenny"), number: 3 },
      { ...withPhoto("Dáire Nally", "Newtown Blues", "daire-nally"), number: 4 },
      { ...withPhoto("Conall McKeever", "Clan na Gael", "conall-mckeever"), number: 5 },
      { ...withPhoto("Dara McDonnell", "Naomh Máirtín", "dara-mcdonnell"), number: 6 },
      { ...withPhoto("Craig Lennon", "St Mochta’s", "craig-lennon"), number: 7 },
      { ...withPhoto("Conor Early", "Na Fianna, Dublin", "conor-early"), number: 8 },
      { ...withPhoto("Paul Mathews", "St Fechin’s", "paul-mathews"), number: 9 },
      { ...withPhoto("James Maguire", "Carrickmacross Emmets", "james-maguire"), number: 10 },
      { ...withPhoto("Sam Mulroy", "Naomh Máirtín", "sam-mulroy", true), number: 11 },
      { ...withPhoto("Conor Grimes", "Glen Emmets", "conor-grimes"), number: 12 },
      { ...withPhoto("Kieran McArdle", "St Bride’s", "kieran-mcardle"), number: 13 },
      { ...withPhoto("Ciarán Downey", "Newtown Blues", "ciaran-downey"), number: 14 },
      { ...withPhoto("Ryan Burns", "Hunterstown Rovers", "ryan-burns"), number: 15 },
      { ...withPhoto("Tiernan Markey", "St Mary’s, Ardee", "tiernan-markey"), number: 16 },
      { ...withPhoto("Conor Branigan", "Newtown Blues", "conor-branigan"), number: 17 },
      { ...withPhoto("Ciarán Byrne", "St Mochta’s", "ciaran-byrne"), number: 18 },
      { ...withPhoto("Tommy Durnin", "Westerns", "tommy-durnin"), number: 19 },
      { ...withPhoto("Leonard Grey", "St Patrick’s", "leonard-grey"), number: 20 },
      { ...withPhoto("Ciarán Keenan", "St Mary’s, Ardee", "ciaran-keenan"), number: 21 },
      { ...withPhoto("Conall McCaul", "St Joseph’s", "conall-mccaul"), number: 22 },
      { ...withPhoto("Tadhg McDonnell", "St Mary’s, Ardee", "tadhg-mcdonnell"), number: 23 },
      { ...withPhoto("Seán Reynolds", "Stabannon Parnells", "sean-reynolds"), number: 24 },
      { ...withPhoto("Padraic Tinnelly", "Dundalk Gaels", "padraic-tinnelly"), number: 25 },
      { ...withPhoto("Anthony Williams", "Dreadnots", "anthony-williams"), number: 26 },
      // Not in that matchday 26, so no number.
      withPhoto("Eoghan Callaghan", "Naomh Máirtín", "eoghan-callaghan"),
      withPhoto("Seán Callaghan", "St Mary’s, Ardee", "sean-callaghan"),
      withPhoto("Dermot Campbell", "Dreadnots", "dermot-campbell"),
      withPhoto("Liam Jackson", "St Mary’s, Ardee", "liam-jackson"),
      withPhoto("Tom Jackson", "St Mary’s, Ardee", "tom-jackson"),
      withPhoto("Peter Lynch", "Roche Emmets", "peter-lynch"),
    ],
  },
  {
    slug: "senior-hurling",
    name: "Senior Hurling",
    image: "/images/news/nicky-rackard.jpg",
    hero: "/images/news/fermanagh-league.jpg",
    heroFocus: 12,
    season: "2026 Nicky Rackard Cup panel",
    management: "Management: Paddy McArdle, Diarmuid Murphy, Derek Dunne and Ger Flanagan.",
    players: [
      numbered(1, "Conor Clancy", "St Rynagh’s, Offaly", true),
      numbered(2, "Stephen Kettle", "Knockbridge"),
      numbered(3, "Aaron McGuinness", "Naomh Moninne"),
      numbered(4, "Seán Hodgins", "St Fechin’s"),
      numbered(5, "Peter Fortune", "St Fechin’s"),
      numbered(6, "Michael O’Shea", "Naomh Moninne"),
      numbered(7, "John Casey", "Naomh Moninne"),
      numbered(8, "Darren Geoghegan", "Naomh Moninne"),
      numbered(9, "Mark Gahan", "Naomh Moninne"),
      numbered(10, "Conor Murphy", "Naomh Moninne"),
      numbered(11, "Seán Flynn", "Knockbridge"),
      numbered(12, "Seaghan Conneely", "St Fechin’s"),
      numbered(13, "Ciarán McKelvey", "Naomh Moninne"),
      numbered(14, "Andrew La Touche Cosgrave", "Monaleen, Limerick"),
      numbered(15, "Ricky McKeown", "Knockbridge"),
      numbered(16, "Conor Whyte", "Naomh Moninne"),
      numbered(17, "Seán Magill", "Naomh Moninne"),
      numbered(18, "James Murphy", "Naomh Moninne"),
      numbered(19, "Sam Phelan", "Naomh Moninne"),
      numbered(20, "Ronan Hackett", "St Fechin’s"),
      numbered(21, "Cathal Azzopardi", "Naomh Moninne"),
      numbered(22, "Thomas McCreesh", "St Fechin’s"),
      numbered(23, "Fionn Cumiskey", "Naomh Moninne"),
      numbered(24, "James Costelloe", "Knockbridge"),
      numbered(25, "Paddy McCarthy", "St Fechin’s"),
      numbered(26, "Jake McNamara", "Knockbridge"),
    ],
  },
  {
    slug: "u20-football",
    name: "U20 Football",
    image: "/images/news/u20-final.jpg",
    hero: "/images/news/u20-final.jpg",
    heroFocus: 8,
    season: "2026 championship panel",
    management: "Manager: Fergal Reel.",
    players: [
      // Numbers: Louth GAA team sheet v Dublin, 1 April 2026.
      { ...withPhoto("Tiernan Markey", "St Mary’s, Ardee", "u20/tiernan-markey"), number: 1 },
      { ...withPhoto("Micheál McGlew", "St Fechin’s", "u20/micheal-mcglew"), number: 2 },
      { ...withPhoto("Micheál Reid", "Hunterstown Rovers", "u20/micheal-reid"), number: 3 },
      { ...withPhoto("Daniel Craven", "St Mochta’s", "u20/daniel-craven"), number: 4 },
      { ...withPhoto("Donnacha Skinnader", "Dreadnots", "u20/donnacha-skinnader"), number: 5 },
      { ...withPhoto("Cormac McKeown", "St Joseph’s", "u20/cormac-mckeown", true), number: 6 },
      { ...withPhoto("Tadhg Devaney", "Glyde Rangers", "u20/tadhg-devaney"), number: 7 },
      { ...withPhoto("Colm Hackett", "St Fechin’s", "u20/colm-hackett"), number: 8 },
      { ...withPhoto("Conor McGinty", "O’Raghallaighs", "u20/conor-mcginty"), number: 9 },
      { ...withPhoto("Shane Lennon", "St Mochta’s", "u20/shane-lennon"), number: 10 },
      { ...withPhoto("Tony McDonnell", "Dundalk Gaels", "u20/tony-mcdonnell"), number: 11 },
      { ...withPhoto("Pearse Grimes Murphy", "St Joseph’s", "u20/pearse-grimes-murphy"), number: 12 },
      { ...withPhoto("Adam Gillespie", "St Mary’s, Ardee", "u20/adam-gillespie"), number: 13 },
      { ...withPhoto("Seán Flynn", "Mattock Rangers", "u20/sean-flynn"), number: 14 },
      { ...withPhoto("Cillian McQuillan", "Naomh Fionnbarra / St Anne’s", "u20/cillian-mcquillan"), number: 15 },
      { ...withPhoto("Cian O’Donoghue", "Geraldines", "u20/cian-odonoghue"), number: 16 },
      { ...withPhoto("Donal McArdle", "St Bride’s", "u20/donal-mcardle"), number: 17 },
      { ...withPhoto("Padraic Tinnelly", "Dundalk Gaels", "u20/padraic-tinnelly"), number: 18 },
      { ...withPhoto("Ben McKeown", "St Joseph’s", "u20/ben-mckeown"), number: 19 },
      { ...withPhoto("Conor Mac Críosta", "Newtown Blues", "u20/conor-mac-criosta"), number: 20 },
      { ...withPhoto("Andrew O’Reilly", "Naomh Fionnbarra / St Anne’s", "u20/andrew-oreilly"), number: 21 },
      { ...withPhoto("Eoin McCoy", "Newtown Blues", "u20/eoin-mccoy"), number: 22 },
      { ...withPhoto("Cian Spaight", "Geraldines", "u20/cian-spaight"), number: 23 },
      { ...withPhoto("Ryan Shevlin", "Stabannon Parnells", "u20/ryan-shevlin"), number: 24 },
      { ...withPhoto("Niall Morgan", "Cooley Kickhams", "u20/niall-morgan"), number: 25 },
      { ...withPhoto("Flynn Markey", "St Mary’s, Ardee", "u20/flynn-markey"), number: 26 },
      // Not in that matchday 26, so no number.
      withPhoto("Rian Devlin", "St Joseph’s", "u20/rian-devlin"),
      withPhoto("Emmett Duffy", "Cooley Kickhams", "u20/emmett-duffy"),
      withPhoto("Tom Grimes", "Mattock Rangers", "u20/tom-grimes"),
      withPhoto("Rian Hickey", "Mattock Rangers", "u20/rian-hickey"),
      withPhoto("Ryan Kelly", "Newtown Blues", "u20/ryan-kelly"),
      withPhoto("Keelin Martin", "St Mary’s, Ardee", "u20/keelin-martin"),
      withPhoto("Ciarán McGinty", "St Fechin’s", "u20/ciaran-mcginty"),
      withPhoto("Paddy McHugh", "Glen Emmets", "u20/paddy-mchugh"),
      withPhoto("Eoghan McKeown", "Glen Emmets", "u20/eoghan-mckeown"),
      withPhoto("Andy Murphy", "St Mary’s, Ardee", "u20/andy-murphy"),
      withPhoto("Ciarán Russell", "Hunterstown Rovers", "u20/ciaran-russell"),
      withPhoto("Dylan Shevlin", "Stabannon Parnells", "u20/dylan-shevlin"),
    ],
  },
];
