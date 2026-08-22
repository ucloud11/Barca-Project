import { useMemo, useState, useRef, useCallback } from 'react';
import { Helmet } from 'react-helmet-async';
import { useHistory } from '../api/hooks';
import type { HistoryEvent, Era } from '../types';
import EraLabel from '../components/history/EraLabel';
import Timeline from '../components/history/Timeline';
import Breadcrumb from '../components/common/Breadcrumb';
import Loading from '../components/common/Loading';
import EmptyState from '../components/common/EmptyState';
import { ERA_LABELS } from '../utils/constants';

export default function HistoryPage() {
  const [selectedEra, setSelectedEra] = useState<Era | 'all'>('all');
  const timelineRef = useRef<HTMLDivElement>(null);
  const eraSectionRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  const { data: eventsData, isLoading, error } = useHistory();

  // 在组件内部计算
  const events = eventsData ?? [];

  // Sort by year ascending
  const sortedEvents = useMemo(() => {
    return [...events].sort((a, b) => a.year - b.year);
  }, [events]);

  // Filter by selected era
  const filteredEvents = useMemo(() => {
    if (selectedEra === 'all') return sortedEvents;
    return sortedEvents.filter((e) => e.era === selectedEra);
  }, [sortedEvents, selectedEra]);

  // Group events by era for section scroll targets
  const eraEventsMap = useMemo(() => {
    const map = new Map<Era | 'all', HistoryEvent[]>();
    map.set('all', sortedEvents);
    for (const event of sortedEvents) {
      if (!map.has(event.era)) {
        map.set(event.era, []);
      }
      map.get(event.era)!.push(event);
    }
    return map;
  }, [sortedEvents]);

  // Scroll to era section when selectedEra changes
  const handleEraChange = useCallback((era: Era | 'all') => {
    setSelectedEra(era);
    if (era === 'all') {
      timelineRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      const el = eraSectionRefs.current.get(era);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, []);

  // Set ref for era sections
  const setEraRef = useCallback((era: Era, el: HTMLDivElement | null) => {
    if (el) {
      eraSectionRefs.current.set(era, el);
    } else {
      eraSectionRefs.current.delete(era);
    }
  }, []);

  if (isLoading) return <Loading type="skeleton" />;
  if (error || !eventsData) {
    return <EmptyState icon="📜" title="加载失败" description="无法加载历史数据" />;
  }

  return (
    <>
      <Helmet>
        <title>俱乐部历史 - FC Barcelona</title>
      </Helmet>

      <div className="max-w-4xl mx-auto">
        {/* Breadcrumb */}
        <Breadcrumb
          items={[
            { label: '首页', path: '/' },
            { label: '俱乐部历史' },
          ]}
        />

        {/* Page header */}
        <div className="mb-8">
          <h1 className="font-heading font-extrabold text-2xl md:text-3xl text-barca-blue mb-2">
            俱乐部历史
          </h1>
          <p className="text-gray-500 text-sm">
            从1899年至今，跨越一个多世纪的荣耀历程
          </p>
        </div>

        {/* Era filter */}
        <div className="mb-8">
          <EraLabel selectedEra={selectedEra} onEraChange={handleEraChange} />
        </div>

        {/* Timeline */}
        <div ref={timelineRef}>
          {selectedEra === 'all' ? (
            /* Show all eras grouped with section headers */
            <div className="space-y-16">
              {Array.from(eraEventsMap.entries())
                .filter(([era]) => era !== 'all')
                .sort(([eraA], [eraB]) => {
                  const eventsA = eraEventsMap.get(eraA) || [];
                  const eventsB = eraEventsMap.get(eraB) || [];
                  const yearA = eventsA[0]?.year ?? 9999;
                  const yearB = eventsB[0]?.year ?? 9999;
                  return yearA - yearB;
                })
                .map(([era, eraEvents]) => (
                  <div
                    key={era}
                    ref={(el) => setEraRef(era as Era, el)}
                  >
                    {/* Era section header */}
                    <div className="text-center mb-8">
                      <h2 className="inline-block px-6 py-2 rounded-full bg-barca-blue-pale text-barca-blue font-heading font-bold text-lg">
                        {ERA_LABELS[era]}
                      </h2>
                    </div>
                    <Timeline events={eraEvents} />
                  </div>
                ))}
            </div>
          ) : (
            /* Show only filtered era */
            <div>
              <div className="text-center mb-8">
                <h2 className="inline-block px-6 py-2 rounded-full bg-barca-blue-pale text-barca-blue font-heading font-bold text-lg">
                  {ERA_LABELS[selectedEra]}
                </h2>
              </div>
              {filteredEvents.length > 0 ? (
                <Timeline events={filteredEvents} />
              ) : (
                <div className="text-center py-12 text-gray-400">
                  该时期暂无历史事件
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}