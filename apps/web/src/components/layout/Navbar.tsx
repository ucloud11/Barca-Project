import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { IoMenu, IoClose, IoChevronDown } from 'react-icons/io5';

interface NavItem {
  label: string;
  path: string;
  children?: { label: string; path: string }[];
}

const navItems: NavItem[] = [
  { label: '首页', path: '/' },
  {
    label: '球队',
    path: '/squad',
    children: [
      { label: '现役阵容', path: '/squad' },
      { label: '球员数据', path: '/stats' },
      { label: '经典比赛', path: '/classic-matches' },
    ],
  },
  { label: '赛程', path: '/fixtures' },
  {
    label: '历史荣誉',
    path: '/trophies',
    children: [
      { label: '俱乐部历史', path: '/history' },
      { label: '荣誉奖杯', path: '/trophies' },
    ],
  },
  { label: '新闻', path: '/news' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const baseLinkClass = ({ isActive }: { isActive: boolean }) =>
    `block px-3 py-2 text-sm font-heading font-bold uppercase tracking-wide transition-colors no-underline rounded ${
      isActive
        ? 'text-barca-gold bg-white/10'
        : 'text-white/80 hover:text-white hover:bg-white/10'
    }`;

  return (
    <nav className="bg-barca-blue-dark sticky top-0 z-50 shadow-lg">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6">
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center h-12 gap-1">
          {navItems.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => setOpenDropdown(item.label)}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <NavLink
                to={item.path}
                end={item.path === '/'}
                className={(p) => `${baseLinkClass(p)} flex items-center gap-1`}
              >
                {item.label}
                {item.children && <IoChevronDown className="text-xs" />}
              </NavLink>
              {item.children && openDropdown === item.label && (
                <div className="absolute top-full left-0 mt-0 bg-barca-blue-dark rounded-b-md shadow-xl border-t-2 border-barca-gold min-w-[140px] overflow-hidden z-50">
                  {item.children.map((child) => (
                    <NavLink
                      key={child.path}
                      to={child.path}
                      className="block px-4 py-2.5 text-sm text-white/80 hover:text-white hover:bg-white/10 no-underline transition-colors"
                    >
                      {child.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Mobile Hamburger */}
        <div className="flex md:hidden items-center justify-between h-12">
          <span className="text-white font-heading font-bold text-sm tracking-wide">菜单</span>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-white p-1"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <IoClose size={24} /> : <IoMenu size={24} />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden bg-barca-blue-dark border-t border-white/10 pb-4">
            {navItems.map((item) => (
              <div key={item.label}>
                <Link
                  to={item.path}
                  className="block px-4 py-3 text-white/80 hover:text-white hover:bg-white/5 no-underline text-sm font-medium border-b border-white/5"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="bg-barca-blue/40">
                    {item.children.map((child) => (
                      <Link
                        key={child.path}
                        to={child.path}
                        className="block px-8 py-2.5 text-white/60 hover:text-white hover:bg-white/5 no-underline text-sm"
                        onClick={() => setMobileOpen(false)}
                      >
                        ↳ {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
