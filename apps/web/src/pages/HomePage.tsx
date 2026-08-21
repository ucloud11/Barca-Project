import { Helmet } from 'react-helmet-async';
import HeroBanner from '../components/home/HeroBanner';
import UpcomingMatchCard from '../components/home/UpcomingMatchCard';
import TrophyHighlight from '../components/home/TrophyHighlight';
import TopPlayersRow from '../components/home/TopPlayersRow';
import LatestNewsCarousel from '../components/home/LatestNewsCarousel';

export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>FC Barcelona 球迷网站 - 首页</title>
      </Helmet>

      <div>
        {/* Hero Banner */}
        <HeroBanner />

        {/* Upcoming Match + Trophy Highlight */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-6">
          <div className="md:col-span-3">
            <UpcomingMatchCard />
          </div>
          <div className="md:col-span-2">
            <TrophyHighlight />
          </div>
        </div>

        {/* Top Players Row */}
        <TopPlayersRow />

        {/* Latest News Carousel */}
        <LatestNewsCarousel />
      </div>
    </>
  );
}
