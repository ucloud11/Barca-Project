import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useTrophies } from '../api/hooks';
import type { Competition } from '../types';
import TrophyCabinet from '../components/trophies/TrophyCabinet';
import Tabs from '../components/common/Tabs';
import Breadcrumb from '../components/common/Breadcrumb';
import StatItem from '../components/common/StatItem';
import Loading from '../components/common/Loading';
import EmptyState from '../components/common/EmptyState';

const FILTER_TABS = [
  { key: 'all', label: '全部' },
  { key: 'UCL', label: '欧冠' },
  { key: 'LaLiga', label: '西甲' },
  { key: 'CopaDelRey', label: '国王杯' },
  { key: 'other', label: '其他' },
];

const OTHER_COMPETITIONS: Competition[] = [
  'SupercopaEspana',
  'ClubWorldCup',
  'UefaSuperCup',
  'CupWinnersCup',
  'FairsCup',
  'Other',
];

export default function TrophiesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCat = searchParams.get('cat') || 'all';

  const { data: trophiesData, isLoading, error } = useTrophies();

  // 在组件内部计算
  const trophies = trophiesData ?? [];

  const handleTabChange = (key: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (key === 'all') {
      newParams.delete('cat');
    } else {
      newParams.set('cat', key);
    }
    setSearchParams(newParams);
  };

  const filteredTrophies = useMemo(() => {
    if (activeCat === 'all') return trophies;
    if (activeCat === 'other') {
      return trophies.filter((t) => OTHER_COMPETITIONS.includes(t.competition));
    }
    return trophies.filter((t) => t.competition === activeCat);
  }, [trophies, activeCat]);

  // Calculate total trophies
  const totalCount = useMemo(() => {
    return trophies.reduce((sum, t) => sum + t.count, 0);
  }, [trophies]);

  // Tabs with counts
  const tabsWithCounts = useMemo(() => {
    return FILTER_TABS.map((tab) => {
      let count: number | undefined;
      if (tab.key === 'all') {
        count = trophies.length;
      } else if (tab.key === 'other') {
        count = trophies.filter((t) => OTHER_COMPETITIONS.includes(t.competition)).length;
      } else {
        count = trophies.filter((t) => t.competition === tab.key).length;
      }
      return { ...tab, count };
    });
  }, [trophies]);

  if (isLoading) return <Loading type="skeleton" />;
  if (error || !trophiesData) {
    return <EmptyState icon="🏆" title="加载失败" description="无法加载奖杯数据" />;
  }

  return (
    <>
      <Helmet>
        <title>荣誉奖杯 - FC Barcelona</title>
      </Helmet>

      <div className="max-w-5xl mx-auto">
        {/* Breadcrumb */}
        <Breadcrumb
          items={[
            { label: '首页', path: '/' },
            { label: '荣誉奖杯' },
          ]}
        />

        {/* Page header */}
        <div className="mb-6">
          <h1 className="font-heading font-extrabold text-2xl md:text-3xl text-barca-blue mb-2">
            荣誉奖杯
          </h1>
          <p className="text-gray-500 text-sm">
            巴塞罗那足球俱乐部百年荣耀，铸就辉煌
          </p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
            <StatItem label="冠军总数" value={totalCount} color="gold" size="lg" />
          </div>
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
            <StatItem label="欧冠冠军" value={5} color="blue" size="lg" />
          </div>
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
            <StatItem label="西甲冠军" value={27} color="red" size="lg" />
          </div>
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
            <StatItem label="国王杯冠军" value={31} color="blue" size="lg" />
          </div>
        </div>

        {/* Tabs filter */}
        <div className="mb-6">
          <Tabs
            tabs={tabsWithCounts}
            activeKey={activeCat}
            onChange={handleTabChange}
          />
        </div>

        {/* Trophy cabinet grid */}
        {filteredTrophies.length > 0 ? (
          <TrophyCabinet trophies={filteredTrophies} />
        ) : (
          <div className="text-center py-16 bg-white rounded-lg border border-gray-200">
            <p className="text-gray-400 text-lg">暂无该分类的奖杯</p>
          </div>
        )}
      </div>
    </>
  );
}