import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';

interface BannerSlide {
  image: string;
  title: string;
  subtitle: string;
}

const slides: BannerSlide[] = [
  {
    image: '/images/banners/banner-1.jpg',
    title: '巴塞罗那足球俱乐部',
    subtitle: 'Més que un club · 不仅仅是一家俱乐部',
  },
  {
    image: '/images/banners/banner-2.jpg',
    title: '拉玛西亚的奇迹',
    subtitle: '世界最伟大的足球青训营，培养出梅西、哈维、伊涅斯塔等传奇巨星',
  },
  {
    image: '/images/banners/banner-3.jpg',
    title: '诺坎普 — 足球的圣殿',
    subtitle: '欧洲最大的足球场，承载着亿万球迷的梦想与荣耀',
  },
  {
    image: '/images/banners/banner-4.jpg',
    title: 'Tiki-Taka 足球哲学',
    subtitle: '传控足球的极致演绎，用艺术的方式赢得比赛',
  },
  {
    image: '/images/banners/banner-5.jpg',
    title: '新一代红蓝军团',
    subtitle: '亚马尔、佩德里、加维领衔的青春风暴，续写巴萨辉煌篇章',
  },
];

export default function HeroBanner() {
  return (
    <div className="relative rounded-xl overflow-hidden mb-6">
      <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          bulletClass: 'swiper-pagination-bullet',
          bulletActiveClass: 'swiper-pagination-bullet-active',
        }}
        loop={true}
        className="w-full h-[320px] md:h-[420px]"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full h-full">
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.currentTarget;
                  target.style.display = 'none';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-barca-blue-dark/90 via-barca-blue/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
                <h2 className="font-heading font-extrabold text-2xl md:text-4xl text-white mb-2">
                  {slide.title}
                </h2>
                <p className="text-barca-gold text-sm md:text-lg font-heading font-bold">
                  {slide.subtitle}
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <style>{`
        .swiper-pagination-bullet {
          width: 10px;
          height: 10px;
          background: rgba(255, 255, 255, 0.5);
          opacity: 1;
          transition: all 0.3s ease;
        }
        .swiper-pagination-bullet-active {
          background: #FFD700;
          width: 28px;
          border-radius: 5px;
        }
      `}</style>
    </div>
  );
}
