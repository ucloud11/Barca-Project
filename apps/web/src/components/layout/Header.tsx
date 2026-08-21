import { Link } from 'react-router-dom';
import { CLUB_INFO } from '../../utils/constants';

export default function Header() {
  return (
    <header className="bg-barca-blue text-white">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 flex items-center justify-between h-16 md:h-20">
        {/* Logo & Club Name */}
        <Link to="/" className="flex items-center gap-3 no-underline text-white">
          <div className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-full flex items-center justify-center flex-shrink-0">
            <img
              src="/images/logos/barca-crest.png"
              alt="FC Barcelona"
              className="w-7 h-7 md:w-8 md:h-8 object-contain"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                target.parentElement!.innerHTML = '<span class="text-barca-blue font-bold text-base md:text-lg">FCB</span>';
              }}
            />
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-extrabold text-base md:text-xl tracking-wide leading-tight">
              {CLUB_INFO.nameEn.split(' ')[0]}
            </span>
            <span className="font-heading font-extrabold text-sm md:text-lg tracking-wide leading-tight text-barca-gold">
              {CLUB_INFO.nameEn.split(' ')[1]}
            </span>
          </div>
        </Link>

        {/* Motto */}
        <div className="hidden md:block text-center">
          <p className="text-barca-gold font-heading font-bold text-sm italic tracking-wider">
            {CLUB_INFO.motto}
          </p>
          <p className="text-white/60 text-xs">{CLUB_INFO.mottoZh}</p>
        </div>

        {/* Right side - decoration */}
        <div className="hidden md:flex items-center gap-2">
          <div className="flex gap-1">
            <div className="w-3 h-6 bg-barca-red rounded-sm"></div>
            <div className="w-3 h-6 bg-barca-blue rounded-sm"></div>
            <div className="w-3 h-6 bg-barca-gold rounded-sm"></div>
            <div className="w-3 h-6 bg-barca-red rounded-sm"></div>
          </div>
          <span className="text-white/60 text-xs ml-2">{CLUB_INFO.founded} - 至今</span>
        </div>
      </div>
    </header>
  );
}
