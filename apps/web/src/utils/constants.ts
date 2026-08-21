export const CLUB_INFO = {
  fullName: '巴塞罗那足球俱乐部',
  nameEn: 'FC Barcelona',
  motto: 'Més que un club',
  mottoZh: '不仅仅是一家俱乐部',
  founded: 1899,
  stadium: '诺坎普球场',
  stadiumEn: 'Camp Nou',
  capacity: 99354,
  president: '拉波尔塔',
  colors: {
    blue: '#004D98',
    red: '#A50044',
    gold: '#FFD700',
  },
} as const;

export const POSITION_LABELS: Record<string, string> = {
  GK: '门将',
  DF: '后卫',
  MF: '中场',
  FW: '前锋',
};

export const NEWS_CATEGORY_LABELS: Record<string, string> = {
  'match-report': '比赛战报',
  'transfer': '转会动态',
  'injury': '伤病更新',
  'club-news': '俱乐部新闻',
  'interview': '球员采访',
  'analysis': '战术分析',
};

export const ERA_LABELS: Record<string, string> = {
  'foundation': '创立时期 (1899)',
  'early-years': '早期岁月 (1900-1957)',
  'camp-nou-era': '诺坎普时代 (1957-1973)',
  'cruyff-era': '克鲁伊夫时代 (1973-1996)',
  'dream-team': '梦之队 (1990-1994)',
  'transition': '过渡时期 (1996-2003)',
  'rijkaard-era': '里杰卡尔德时期 (2003-2008)',
  'guardiola-era': '瓜迪奥拉时期 (2008-2012)',
  'msn-era': 'MSN时代 (2014-2017)',
  'modern-era': '现代时期 (2018-至今)',
};

export const COMPETITION_LABELS: Record<string, string> = {
  'LaLiga': '西甲联赛',
  'UCL': '欧洲冠军联赛',
  'CopaDelRey': '国王杯',
  'SupercopaEspana': '西班牙超级杯',
  'ClubWorldCup': '世俱杯',
  'UefaSuperCup': '欧洲超级杯',
  'CupWinnersCup': '欧洲优胜者杯',
  'FairsCup': '国际城市博览会杯',
  'Other': '其他荣誉',
};
