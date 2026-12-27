export type Partner = {
  name: string;
  href: string;
  logo: string;
  width: number;
  height: number;
};

const partner = (name: string, file: string, width: number, height: number, href: string): Partner => ({
  name,
  href,
  logo: `/partners/${file}.png`,
  width,
  height,
});

export const officialSponsor = partner("STATSports", "statsports", 744, 175, "https://statsports.com/");
export const kitSponsor = partner("O’Neills", "oneills", 236, 77, "https://www.oneills.com/int_en/");

/** The 2026 list and logos published on louthgaa.ie/sponsors. */
export const officialPartners: Partner[] = [
  partner("Morgan Fuels", "morgan-fuels", 369, 146, "https://morganfuels.com/"),
  partner("Blackstone Motors", "blackstone-motors", 583, 150, "https://www.blackstonemotors.ie/"),
  partner("Sports Direct", "sports-direct", 396, 186, "https://ie.sportsdirect.com/"),
  partner("North East Credit Union", "north-east-credit-union", 520, 186, "https://www.dundalkcu.ie/"),
  partner("Protection & Prosperity Financial Services", "ppfs", 578, 184, "https://ppfs.ie/"),
  partner("John O’Neill Sand & Gravel", "john-oneill", 383, 160, "https://www.facebook.com/p/John-ONeill-Sand-Gravel-100065208325801/"),
  partner("Anchor Tours", "anchor-tours", 384, 90, "https://anchortours.ie/"),
  partner("Powerscreen New England", "powerscreen", 364, 122, "https://powerscreen-ne.com/"),
  partner("CTI Business Solutions", "cti", 238, 137, "https://cti.ie/"),
  partner("Dundalk Institute of Technology", "dkit", 235, 147, "https://www.dkit.ie/"),
  partner("Cullen Autoparts", "cullen-autoparts", 279, 146, "https://cullenautoparts.ie/"),
  partner("Hollywood Developments", "hollywood", 220, 149, "https://hollywooddev.com/"),
  partner("Rocwell Natural Mineral Water", "rocwell", 337, 118, "https://rocwellwater.com/"),
  partner("Clinton Travel", "clinton-travel", 194, 138, "https://www.facebook.com/p/Clinton-Travel-61562657291401/"),
  partner("DkIT Sport", "dkit-sport", 236, 131, "https://dkitsport.ie/"),
  partner("Fastfix Direct", "fastfix", 425, 74, "https://fastfixdirect.ie/"),
  partner("Uniquely", "uniquely", 332, 88, "https://uniquely.ie/"),
  partner("WuXi Biologics", "wuxi", 390, 117, "https://www.wuxibiologics.com/"),
  partner("Anglo Printers", "anglo-printers", 180, 127, "https://angloprinters.ie/"),
  partner("LMFM", "lmfm", 169, 138, "https://www.lmfm.ie/"),
];
