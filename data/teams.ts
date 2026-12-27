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
    season: "2026 championship panel",
    management: "Manager: Gavin Devlin. Assistant manager: Peter Dooley.",
    players: [
      withPhoto("Sam Mulroy", "Naomh Máirtín", "sam-mulroy", true),
      withPhoto("Niall McDonnell", "St Fechin’s", "niall-mcdonnell"),
      withPhoto("Tiernan Markey", "St Mary’s, Ardee", "tiernan-markey"),
      withPhoto("Conor Branigan", "Newtown Blues", "conor-branigan"),
      withPhoto("Ryan Burns", "Hunterstown Rovers", "ryan-burns"),
      withPhoto("Ciarán Byrne", "St Mochta’s", "ciaran-byrne"),
      withPhoto("Eoghan Callaghan", "Naomh Máirtín", "eoghan-callaghan"),
      withPhoto("Seán Callaghan", "St Mary’s, Ardee", "sean-callaghan"),
      withPhoto("Dermot Campbell", "Dreadnots", "dermot-campbell"),
      withPhoto("Emmet Carolan", "Newtown Blues", "emmet-carolan"),
      withPhoto("Ciarán Downey", "Newtown Blues", "ciaran-downey"),
      withPhoto("Tommy Durnin", "Westerns", "tommy-durnin"),
      withPhoto("Conor Early", "Na Fianna, Dublin", "conor-early"),
      withPhoto("Leonard Grey", "St Patrick’s", "leonard-grey"),
      withPhoto("Conor Grimes", "Glen Emmets", "conor-grimes"),
      withPhoto("Liam Jackson", "St Mary’s, Ardee", "liam-jackson"),
      withPhoto("Tom Jackson", "St Mary’s, Ardee", "tom-jackson"),
      withPhoto("Ciarán Keenan", "St Mary’s, Ardee", "ciaran-keenan"),
      withPhoto("Craig Lennon", "St Mochta’s", "craig-lennon"),
      withPhoto("Peter Lynch", "Roche Emmets", "peter-lynch"),
      withPhoto("James Maguire", "Carrickmacross Emmets", "james-maguire"),
      withPhoto("Paul Mathews", "St Fechin’s", "paul-mathews"),
      withPhoto("Kieran McArdle", "St Bride’s", "kieran-mcardle"),
      withPhoto("Conall McCaul", "St Joseph’s", "conall-mccaul"),
      withPhoto("Dara McDonnell", "Naomh Máirtín", "dara-mcdonnell"),
      withPhoto("Tadhg McDonnell", "St Mary’s, Ardee", "tadhg-mcdonnell"),
      withPhoto("Conall McKeever", "Clan na Gael", "conall-mckeever"),
      withPhoto("Donal McKenny", "St Mary’s, Ardee", "donal-mckenny"),
      withPhoto("Dáire Nally", "Newtown Blues", "daire-nally"),
      withPhoto("Seán Reynolds", "Stabannon Parnells", "sean-reynolds"),
      withPhoto("Padraic Tinnelly", "Dundalk Gaels", "padraic-tinnelly"),
      withPhoto("Anthony Williams", "Dreadnots", "anthony-williams"),
    ],
  },
  {
    slug: "senior-hurling",
    name: "Senior Hurling",
    image: "/images/news/nicky-rackard.jpg",
    hero: "/images/news/fermanagh-league.jpg",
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
    season: "2026 championship panel",
    management: "Manager: Fergal Reel.",
    players: [
      withPhoto("Cormac McKeown", "St Joseph’s", "u20/cormac-mckeown", true),
      withPhoto("Daniel Craven", "St Mochta’s", "u20/daniel-craven"),
      withPhoto("Tadhg Devaney", "Glyde Rangers", "u20/tadhg-devaney"),
      withPhoto("Rian Devlin", "St Joseph’s", "u20/rian-devlin"),
      withPhoto("Emmett Duffy", "Cooley Kickhams", "u20/emmett-duffy"),
      withPhoto("Seán Flynn", "Mattock Rangers", "u20/sean-flynn"),
      withPhoto("Adam Gillespie", "St Mary’s, Ardee", "u20/adam-gillespie"),
      withPhoto("Tom Grimes", "Mattock Rangers", "u20/tom-grimes"),
      withPhoto("Pearse Grimes Murphy", "St Joseph’s", "u20/pearse-grimes-murphy"),
      withPhoto("Colm Hackett", "St Fechin’s", "u20/colm-hackett"),
      withPhoto("Rian Hickey", "Mattock Rangers", "u20/rian-hickey"),
      withPhoto("Ryan Kelly", "Newtown Blues", "u20/ryan-kelly"),
      withPhoto("Shane Lennon", "St Mochta’s", "u20/shane-lennon"),
      withPhoto("Conor Mac Críosta", "Newtown Blues", "u20/conor-mac-criosta"),
      withPhoto("Tiernan Markey", "St Mary’s, Ardee", "u20/tiernan-markey"),
      withPhoto("Flynn Markey", "St Mary’s, Ardee", "u20/flynn-markey"),
      withPhoto("Keelin Martin", "St Mary’s, Ardee", "u20/keelin-martin"),
      withPhoto("Donal McArdle", "St Bride’s", "u20/donal-mcardle"),
      withPhoto("Eoin McCoy", "Newtown Blues", "u20/eoin-mccoy"),
      withPhoto("Tony McDonnell", "Dundalk Gaels", "u20/tony-mcdonnell"),
      withPhoto("Conor McGinty", "O’Raghallaighs", "u20/conor-mcginty"),
      withPhoto("Ciarán McGinty", "St Fechin’s", "u20/ciaran-mcginty"),
      withPhoto("Micheál McGlew", "St Fechin’s", "u20/micheal-mcglew"),
      withPhoto("Paddy McHugh", "Glen Emmets", "u20/paddy-mchugh"),
      withPhoto("Ben McKeown", "St Joseph’s", "u20/ben-mckeown"),
      withPhoto("Eoghan McKeown", "Glen Emmets", "u20/eoghan-mckeown"),
      withPhoto("Cillian McQuillan", "Naomh Fionnbarra / St Anne’s", "u20/cillian-mcquillan"),
      withPhoto("Niall Morgan", "Cooley Kickhams", "u20/niall-morgan"),
      withPhoto("Andy Murphy", "St Mary’s, Ardee", "u20/andy-murphy"),
      withPhoto("Cian O’Donoghue", "Geraldines", "u20/cian-odonoghue"),
      withPhoto("Andrew O’Reilly", "Naomh Fionnbarra / St Anne’s", "u20/andrew-oreilly"),
      withPhoto("Micheál Reid", "Hunterstown Rovers", "u20/micheal-reid"),
      withPhoto("Ciarán Russell", "Hunterstown Rovers", "u20/ciaran-russell"),
      withPhoto("Dylan Shevlin", "Stabannon Parnells", "u20/dylan-shevlin"),
      withPhoto("Ryan Shevlin", "Stabannon Parnells", "u20/ryan-shevlin"),
      withPhoto("Donnacha Skinnader", "Dreadnots", "u20/donnacha-skinnader"),
      withPhoto("Cian Spaight", "Geraldines", "u20/cian-spaight"),
      withPhoto("Padraic Tinnelly", "Dundalk Gaels", "u20/padraic-tinnelly"),
    ],
  },
];
