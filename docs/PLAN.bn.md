# Louth GAA ওয়েবসাইট: প্রথম mockup-এর পূর্ণ প্ল্যান

উৎস: ক্লায়েন্টের zip (২৩ ডিসেম্বর ২০২৬), ৭টি PDF: Homepage, Latest News, Fixtures & Results, Teams, Clubs, Partners, History।

"(প্রস্তাব)" লেখা অংশগুলো ক্লায়েন্ট বলেনি, আমাদের সিদ্ধান্ত। বাকি সব PDF থেকে নেওয়া।

## ১. লক্ষ্য

- এখনকার কাজ **প্রথম design mockup**। Tonn Digital ওয়েবসাইটের আগে এটা শেষ করতে হবে।
- (প্রস্তাব) এই Next.js প্রজেক্টেই ক্লিক করা যায় এমন mockup বানাব, sample data দিয়ে। CMS, GAA plugin আর ফর্মের ইমেইল পরের ধাপে।
- রেফারেন্স সাইটগুলো থেকে layout-এর ধারণা নেব, হুবহু কপি নয়। Dublin আর Roscommon নিয়ে ক্লায়েন্ট এটা আলাদা করে বলেছে।

## ২. শুরুর আগে যা ঠিক করা দরকার

**GAA-র "plugin" কোন platform-এর?** ক্লায়েন্ট বলেছে fixtures ও results দেখাতে GAA থেকে একটা plugin পাবে। এটা WordPress plugin হলে Next.js-এ সরাসরি চলবে না। Embed/iframe বা API হলে চলবে।

- Mockup বানাতে এটা আটকাবে না।
- কিন্তু আসল সাইটের platform চূড়ান্ত করার আগে উত্তরটা লাগবেই।

| Plugin-এর ধরন | আসল সাইটের পথ |
|---|---|
| Embed / iframe | Next.js + headless CMS। তবে plugin-এর নিজস্ব design বদলানোর সুযোগ কম |
| API / data feed | Next.js + headless CMS। আমাদের design পুরোটা থাকবে |
| WordPress plugin | WordPress theme, অথবা WordPress backend + Next.js frontend |

## ৩. পেজের তালিকা

| Route | পেজ | প্রধান রেফারেন্স |
|---|---|---|
| `/` | Homepage | Brentford, Dublin GAA, St Kilda |
| `/news` | Latest News | Brentford |
| `/news/[slug]` | একটি খবর (প্রস্তাব: PDF-এ নেই, কিন্তু কার্ডে ক্লিক করলে লাগবে) | নিজস্ব |
| `/fixtures-results` | Fixtures & Results | Brentford, Westmeath, St Kilda |
| `/teams` | ৩টি টিমের কার্ড | Brentford |
| `/teams/[slug]` | Senior Football, Senior Hurling, U20 Football | Brentford, Shelbourne |
| `/clubs` | Clubs + বিস্তারিত popup | Dublin, Roscommon |
| `/partners` | Partners & Sponsors | Brentford |
| `/become-a-sponsor` | যোগাযোগ ফর্ম | নিজস্ব |
| `/history` | ২টি কার্ড | Nottingham Forest |
| `/history/louth-gaa` | Accordion + ছবির slider | Forest, Brentford |
| `/history/roll-of-honour` | Inter-County Roll of Honour | Roscommon |

Shop আলাদা পেজ নয়। এটা O'Neills-এর Louth GAA পেজে নতুন tab-এ যাবে।

## ৪. Design system

**রঙ:** লাল ও সাদা। হলুদ নয়, Brentford-এর maroon-ও নয়।

| কাজ | রঙ | উৎস |
|---|---|---|
| Crest-এর লাল | `#ED3126` | PDF-এর crest থেকে মাপা |
| Button, footer bar, link | `#D6261E` | ক্লায়েন্টের footer ছবি থেকে মাপা। সাদা লেখার contrast প্রায় ৫:১ |
| গাঢ় লাল (overlay, news section) | `#8E1A15` | প্রস্তাব |
| লেখা | `#1A1A1A` | প্রস্তাব |
| হালকা background | `#F7F7F7` | প্রস্তাব |

Crest-এর সোনালি (`#CBB778`) শুধু crest-এর ভেতরেই থাকবে।

**Font (প্রস্তাব):** Heading-এ মোটা condensed font (Anton বা Bebas Neue), body-তে Inter। সব পেজে একই, কারণ ক্লায়েন্ট History আর Roll of Honour-এ এটা বিশেষভাবে চেয়েছে। Irish অক্ষর (á é í ó ú) ঠিক দেখায় কিনা দেখতে হবে।

**বারবার ব্যবহার হবে এমন component:**
`Header`, `TeamsMegaMenu`, `MobileMenu`, `PageHero`, `PillButtons`, `NewsCard`, `FixtureRow`, `TeamCard`, `PlayerCard`, `ClubCard`, `ClubModal`, `Accordion`, `ImageSlider`, `PartnersStrip`, `Footer`

`PageHero` সবচেয়ে গুরুত্বপূর্ণ: full-width ছবি, গাঢ় overlay, নিচে বামে title, আর দরকার হলে pill button। প্রায় সব পেজে এটাই বসবে।

## ৫. সব পেজে যা থাকবে

### Header
- [ ] বামে Louth crest, মাঝে menu, ডানে search ও hamburger icon
- [ ] Menu: Latest, Fixtures & Results, Teams, Clubs, Partners, History, Shop
- [ ] চালু পেজ বা hover করা item-এর নিচে লাল দাগ
- [ ] Teams-এ **hover**: ৩টি কার্ডের mega menu, প্রতিটিতে "View squad →"
- [ ] Teams-এ **click**: `/teams` পেজ
- [ ] (প্রস্তাব) Mobile-এ hover নেই, তাই hamburger menu-র ভেতরে Teams খুলবে

### Our Partners (প্রতি পেজে, footer-এর অংশ)
- [ ] লাল background, দুই দাগের মাঝখানে Louth crest
- [ ] Crest-এর ঠিক নিচে "Our Partners"
- [ ] Brentford-এর মতো কয়েক সারিতে সাদা logo, আপাতত placeholder

### Footer
- [ ] সাদা background-এ ৪ কলাম:
  - **News:** Latest news, Club news, Archive
  - **Matches:** Fixtures and results, Match centre, Tickets
  - **Teams and clubs:** Senior, U20, All clubs
  - **About:** History, Roll of honour, Our partners, Become a sponsor, Contact
- [ ] নিচে লাল bar: © Louth GAA, Privacy, Cookies, Contact, Website by Tonn Digital
- [ ] Mobile layout Dublin GAA-র footer দেখে

## ৬. পেজ অনুযায়ী কাজ

### Homepage (উপর থেকে নিচে, এই ক্রমেই)
1. [ ] **Hero:** সর্বশেষ খবরের ছবি, category, title, সময়, "Read" button। নিচে ৩টি খবরের tab ও আগে/পরে তীর
2. [ ] **Latest News:** লাল background, একটি বড় "Featured" খবর, বাকিগুলো slider-এ। PDF-এর ছবি mobile-এর, তাই **Brentford-এর desktop view আলাদা করে দেখে নিতে হবে**
3. [ ] **Upcoming Matches:** St Kilda-র মতো **আড়াআড়ি row**, Dublin-এর চৌকো কার্ড নয়
4. [ ] **Online Shop:** ৩টি কার্ড: Shop Jerseys, Shop Training & Leisurewear, Shop Kids। সব O'Neills-এ যাবে
5. [ ] **Useful Links:** Heritage (Louth GAA through the decades), Clubs (View all clubs), Resources (View Resources)
6. [ ] **Follow Us:** **সাদা background**। X, Facebook, YouTube, Instagram, LinkedIn, TikTok। **Twitch নয়**
7. [ ] Our Partners ও footer

### Latest News
- [ ] Hero title "Latest News", ৫টি pill: All News, Senior Intercounty Football, Hurling, Club, Juvenile
- [ ] নিচে একই ৫টি filter-এর dropdown ও search icon
- [ ] Pill আর dropdown একসাথে মিলে চলবে। (প্রস্তাব) filter URL-এ থাকবে, যেমন `/news?category=hurling`, যাতে share করা যায়
- [ ] Brentford-এর মতো খবরের grid
- [ ] প্রতিটি খবরে category tag, সেটা দিয়েই filter

### Fixtures & Results
- [ ] Hero title "Fixtures & Results", ৩টি pill: Inter-County Football, Hurling, Club
- [ ] "Add to calendar" আর subtitle **বাদ**
- [ ] মাঝখানে tab: Fixtures, Results, Table (চালুটার নিচে লাল দাগ)
- [ ] তার নিচে Competition dropdown। Mockup-এ: All, Senior, Under 20, Minor
- [ ] আড়াআড়ি fixture row: উপরে তারিখ ও competition, মাঝে সময়, দুই পাশে দলের নাম ও crest, নিচে মাঠ

ক্লায়েন্টের screenshot-এর fixtures (সবগুলো Mens Football, Allianz National Football League, Senior):

| তারিখ | ম্যাচ | সময় | মাঠ |
|---|---|---|---|
| শনি, ২৩ জানুয়ারি ২০২৭ | Louth vs Dublin | 14:30 | Inniskeen |
| শনি, ৩০ জানুয়ারি ২০২৭ | Dublin vs Monaghan | 19:00 | Croke Park |
| শনি, ১৩ ফেব্রুয়ারি ২০২৭ | Dublin vs Wexford | 18:00 | Parnell Park |
| শনি, ২০ ফেব্রুয়ারি ২০২৭ | Derry vs Dublin | 17:00 | Find Insurance Celtic Park |

- Results আর Table-এর কোনো data দেওয়া নেই। Sample data বসবে এবং স্পষ্ট করে "sample" লেখা থাকবে।
- GAA score-এর format goals-points, যেমন `1-14`। Row-তে সেই জায়গা রাখতে হবে।

### Teams
- [ ] `/teams`: শুধু ৩টি কার্ড, mega menu-র একই component
- [ ] টিম পেজ: hero-তে crest ও টিমের নাম, তারপর খেলোয়াড়দের grid
- [ ] খেলোয়াড় কার্ড: headshot ও নাম। Goalkeeper/Defender **heading থাকবে না**
- [ ] আপাতত silhouette ও "Player Name" placeholder

### Clubs
- [ ] Hero title "Clubs" ("All Clubs" নয়), ছবি **পুরো width**
- [ ] Search bar, placeholder "Type Club Name", লিখতে লিখতে filter হবে
- [ ] Crest ও নামের grid। Roscommon-এ ৪টি, (প্রস্তাব) আমাদের desktop-এ ৫টি, mobile-এ ২টি
- [ ] নিচে হালকা লাল দাগ, **হলুদ নয়**, "Club Details" লেখা **বাদ**
- [ ] ক্লিক করলে popup: crest, নাম, website, email, ঠিকানা, social, map, আগের/পরের club

### Partners
- [ ] Hero title "Partners & Sponsors", একটাই button: "Become a Sponsor"
- [ ] **Official Sponsor and Kit Sponsor:** STATSports (official), O'Neills (kit), দুটোতেই link
- [ ] **Official Partners:** placeholder logo
- [ ] নিচে "Become A Partner" button, একই ফর্মে যাবে
- [ ] ফর্ম (প্রস্তাব): নাম, প্রতিষ্ঠান, email, ফোন, বার্তা। Mockup-এ কিছু পাঠাবে না

### History
- [ ] Hero title "History", নিচে ২টি কার্ড: History of Louth GAA, Roll of Honour
- [ ] **History of Louth GAA:** যুগ অনুযায়ী accordion। প্রতিটির নিচে ইচ্ছামতো ছবির slider: caption, "2 / 20" গণনা, তীর, progress দাগ
- [ ] **Roll of Honour:** hero title "Inter-County Roll of Honour"। Competition-এর নাম, মোট সংখ্যা, নিচে সালগুলো
- [ ] Roll of Honour-এর আসল তথ্য ক্লায়েন্টের কাছ থেকে নেব। **Roscommon-এর সংখ্যা ব্যবহার করব না**, সাল অনুমানও করব না

## ৭. কাজের ধাপ

| ধাপ | কাজ | শেষ হয়েছে বুঝব যখন |
|---|---|---|
| ০ | ক্লায়েন্টকে প্রশ্ন, রেফারেন্স সাইটের desktop ও mobile দেখা | প্রশ্ন পাঠানো হয়েছে |
| ১ | রঙ, font, Header, Footer, Our Partners, PageHero | সব route-এ একই কাঠামো দেখা যায় |
| ২ | Homepage | ৭টি section ঠিক ক্রমে আছে |
| ৩ | News, Fixtures & Results | Filter ও tab কাজ করে |
| ৪ | Teams, Clubs | Mega menu, search, popup কাজ করে |
| ৫ | Partners, ফর্ম, History-র ৩টি পেজ | Accordion ও slider কাজ করে |
| ৬ | যাচাই ও preview link | নিচের checklist পাস |

(প্রস্তাব) **ধাপ ২-এর পরে homepage ক্লায়েন্টকে দেখানো ভালো।** রঙ, font আর header পছন্দ না হলে তখন বদলানো সহজ, ১২টি পেজের পরে নয়।

### প্রযুক্তি
- প্রজেক্টে আছে: Next.js 16.5, React 19.3, Tailwind 4.3, TypeScript, pnpm।
- এই Next.js version-এ পরিবর্তন আছে, তাই code লেখার আগে `node_modules/next/dist/docs/` পড়তে হবে (`AGENTS.md`-এর নিয়ম)।
- Sample data `data/` folder-এ আলাদা থাকবে, যাতে পরে CMS বা GAA feed বসালে component না বদলাতে হয়।
- Starter-এর dark mode CSS বাদ দিতে হবে, নাহলে সাদা design কারও কারও browser-এ কালো দেখাবে।

### যাচাই checklist
- [ ] ৩৯০, ৭৬৮, ১৪৪০ px width-এ দেখা, পাশে scroll নেই
- [ ] Menu, popup, accordion, slider keyboard দিয়ে চলে, popup Esc-এ বন্ধ হয়
- [ ] সব ছবিতে alt text, লেখার contrast কমপক্ষে ৪.৫:১
- [ ] কোনো link ভাঙা নেই, বাইরের link নতুন tab-এ খোলে
- [ ] কোথাও Brentford, Dublin, Forest বা Roscommon-এর ছবি, logo বা লেখা রয়ে যায়নি (fixture-এর প্রতিপক্ষ county crest বাদে)
- [ ] `pnpm lint` ও `pnpm build` পাস

## ৮. ক্লায়েন্টের কাছ থেকে যা লাগবে

| জিনিস | না পাওয়া পর্যন্ত |
|---|---|
| Louth crest (SVG বা বড় PNG), সাদা version সহ | PDF থেকে নেওয়া crest |
| Club-এর crest ও তথ্য (ক্লায়েন্ট আবার পাঠাবে বলেছে) | ধূসর placeholder |
| Partner logo ও link (পরে দেবে বলেছে) | Placeholder logo |
| নিজেদের match, দল ও মাঠের ছবি, ব্যবহারের অনুমতি সহ | নিরপেক্ষ placeholder |
| খেলোয়াড়দের নাম ও headshot | Silhouette |
| Louth-এর ইতিহাস ও Roll of Honour | Sample লেখা |
| Social media link | খালি link |

## ৯. PDF-এ যা অস্পষ্ট

| বিষয় | Mockup-এ আপাতত যা ধরছি |
|---|---|
| "Become a Sponsor" ও "Become A Partner" দুই নাম | দুটোই রাখছি, একই ফর্ম |
| News-এ "Senior Intercounty Football", Fixtures-এ "Inter-County Football" | PDF-এ যেমন আছে তেমনই |
| "Competition" filter-এ আসলে বয়সভিত্তিক দল (Senior, Under 20, Minor) | Label "Competition", option ওই ৩টি |
| ৪টি fixture-এর মাত্র ১টিতে Louth আছে | ৪টিই দেখাচ্ছি, কারণ ক্লায়েন্ট এই data-ই চেয়েছে |
| Resources পেজে কী থাকবে | কার্ড থাকবে, link আপাতত খালি |
| Footer-এর Archive, Match centre, Tickets পেজের কথা কোথাও নেই | Link দেখাচ্ছি, আপাতত খালি |
| U20 Hurling, Ladies Football, Camogie-র উল্লেখ নেই | রাখছি না |

## ১০. ক্লায়েন্টের দুই প্রশ্নের উত্তর

1. **News update করলে homepage-এর header কি নিজে থেকে বদলাবে?** হ্যাঁ, আসল সাইটে CMS যুক্ত হলে সর্বশেষ খবর নিজেই চলে আসবে। Mockup-এ data স্থির।
2. **History-র প্রতিটি dropdown-এর নিচে scroll করা ছবি দেওয়া যাবে?** হ্যাঁ, প্রতিটি অংশে ঐচ্ছিক slider থাকবে।

## ১১. ক্লায়েন্টকে পাঠানোর খসড়া

> Hi Client,
>
> I've gone through all seven documents and the direction is clear. I'll build the first mockup as a clickable site covering the homepage, Latest News, Fixtures & Results, Teams, Clubs, Partners and History, on desktop and mobile.
>
> To answer your two questions:
> - Yes, the homepage header can update automatically whenever you publish a news article on the finished site.
> - Yes, each History dropdown can have an optional scrollable image gallery at the bottom.
>
> A few things I need from you:
> 1. What format is the GAA fixtures plugin: a WordPress plugin, an embed code or a data feed? This won't hold up the mockup, but it affects which platform we build the final site on.
> 2. Could you send the Louth crest as an SVG or large PNG, and the club crests when you have them?
> 3. Do you have match, team and stadium photos we have permission to use?
> 4. What should the Resources page contain?
> 5. Your sample footer lists Archive, Match Centre and Tickets. Do you want pages for these?
> 6. Only one of the four sample fixtures involves Louth. Are you happy for me to show all four for now?
>
> I'll use placeholders for anything outstanding. I'd suggest I send you the homepage first, so you can confirm the colours, fonts and header before I finish the other pages.
