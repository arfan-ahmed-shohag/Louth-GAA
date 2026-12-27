import { Hero } from "@/components/home/hero";
import { LatestNews } from "@/components/home/latest-news";
import {
  FollowUs,
  OnlineShop,
  UpcomingMatches,
  UsefulLinks,
} from "@/components/home/sections";
import { articles } from "@/data/news";

export default function HomePage() {
  return (
    <>
      <Hero articles={articles.filter((a) => a.featured)} />
      <LatestNews articles={articles.filter((a) => !a.featured).slice(0, 9)} />
      <UpcomingMatches />
      <OnlineShop />
      <UsefulLinks />
      <FollowUs />
    </>
  );
}
