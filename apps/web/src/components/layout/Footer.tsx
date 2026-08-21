import { Link } from 'react-router-dom';
import { CLUB_INFO } from '../../utils/constants';
import { FaTwitter, FaInstagram, FaYoutube, FaFacebook } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-barca-red text-white">
      {/* Main Footer */}
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Club Info */}
          <div>
            <h3 className="font-heading font-extrabold text-lg mb-3 text-barca-gold">
              {CLUB_INFO.nameEn}
            </h3>
            <p className="text-white/70 text-sm leading-relaxed">
              {CLUB_INFO.motto} — {CLUB_INFO.mottoZh}
              <br />
              成立于 {CLUB_INFO.founded} 年
              <br />
              主场：{CLUB_INFO.stadium}（{CLUB_INFO.stadiumEn}）
              <br />
              容量：{CLUB_INFO.capacity.toLocaleString()} 人
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-extrabold text-lg mb-3 text-barca-gold">快速导航</h3>
            <div className="grid grid-cols-2 gap-2">
              <Link to="/squad" className="text-white/70 hover:text-white text-sm no-underline transition-colors">现役阵容</Link>
              <Link to="/fixtures" className="text-white/70 hover:text-white text-sm no-underline transition-colors">赛程表</Link>
              <Link to="/history" className="text-white/70 hover:text-white text-sm no-underline transition-colors">俱乐部历史</Link>
              <Link to="/trophies" className="text-white/70 hover:text-white text-sm no-underline transition-colors">荣誉奖杯</Link>
              <Link to="/news" className="text-white/70 hover:text-white text-sm no-underline transition-colors">新闻资讯</Link>
              <Link to="/stats" className="text-white/70 hover:text-white text-sm no-underline transition-colors">球员数据</Link>
              <Link to="/classic-matches" className="text-white/70 hover:text-white text-sm no-underline transition-colors">经典比赛</Link>
            </div>
          </div>

          {/* Social & Disclaimer */}
          <div>
            <h3 className="font-heading font-extrabold text-lg mb-3 text-barca-gold">关注我们</h3>
            <div className="flex gap-3 mb-4">
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors" aria-label="Twitter">
                <FaTwitter />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors" aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors" aria-label="YouTube">
                <FaYoutube />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors" aria-label="Facebook">
                <FaFacebook />
              </a>
            </div>
            <p className="text-white/40 text-xs">
              本站为非官方球迷网站，与巴塞罗那足球俱乐部无关。
              <br />
              所有数据和图片仅供球迷交流使用。
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-3 flex flex-col md:flex-row justify-between items-center gap-2">
          <p className="text-white/50 text-xs">
            © 2026 FC Barcelona Fan Site. 本站为非官方球迷网站
          </p>
          <p className="text-white/30 text-xs">
            Força Barça! 🔵🔴
          </p>
        </div>
      </div>
    </footer>
  );
}
