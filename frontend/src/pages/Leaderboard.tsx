import React, { useEffect, useState } from 'react';
import { Trophy, Award, Sparkles, Info } from 'lucide-react';
import { api } from '../api/client';
import type { LeaderboardResponse, LeaderboardUser } from '../types';
import { DEMO_LEADERBOARD } from '../data/demoData';
import { useAuthStore } from '../store/useAuthStore';
import { TiltCard } from '../components/ui/TiltCard';
import { AnimatedCounter } from '../components/ui/AnimatedCounter';

export const Leaderboard: React.FC = () => {
  const { user } = useAuthStore();
  const [leaders, setLeaders] = useState<LeaderboardUser[]>([]);
  const [cached, setCached] = useState(false);
  const [isDemoMode, setIsDemoMode] = useState(false);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const res = await api.get<LeaderboardResponse>('/api/leaderboard');
        const list = res.data?.leaderboard || [];
        if (active) {
          if (list.length > 0) {
            setLeaders(list);
            setCached(!!res.data?.cached);
            setIsDemoMode(false);
          } else {
            setLeaders(DEMO_LEADERBOARD);
            setIsDemoMode(true);
          }
        }
      } catch {
        if (active) {
          setLeaders(DEMO_LEADERBOARD);
          setIsDemoMode(true);
        }
      }
    };
    load();
    return () => {
      active = false;
    };
  }, []);

  const topThree = leaders.slice(0, 3);
  const podiumOrder =
    topThree.length === 3 ? [topThree[1], topThree[0], topThree[2]] : topThree;

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#0f1419]/20 bg-[#0d6e4f]/8 px-3 py-1">
            <Trophy className="h-3.5 w-3.5 text-[#9a6518]" />
            <span className="font-mono-data text-[11px] uppercase tracking-[0.16em] text-[#0d6e4f]">
              Stewardship Rankings
            </span>
          </div>
          <h1 className="font-display text-3xl font-semibold text-ink-primary sm:text-4xl">
            Community leaderboard
          </h1>
          <p className="mt-2 text-sm text-ink-secondary sm:text-base">
            Recognizing consistent coastal observers by verified field reports and stewardship points.
          </p>
        </div>

        <span className="font-mono-data inline-flex w-fit items-center gap-1.5 rounded-full border border-[#0f1419]/16 bg-trench px-3 py-1 text-xs text-ink-secondary">
          <Sparkles className="h-3.5 w-3.5 text-[#0d6e4f]" />
          {isDemoMode ? 'Sample preview' : cached ? 'Redis cached' : 'Live PostGIS'}
        </span>
      </div>

      {isDemoMode && (
        <div className="flex items-center gap-2 rounded-xl border border-[#9a6518]/35 bg-[#f4ece0] px-4 py-2.5 text-xs text-[#6e460d]">
          <Info className="h-4 w-4 shrink-0 text-[#9a6518]" />
          <span>Displaying sample preview standings while the backend `/api/leaderboard` endpoint is offline.</span>
        </div>
      )}

      {/* 3D Podium */}
      {podiumOrder.length > 0 && (
        <div className="perspective-stage grid items-end gap-5 md:grid-cols-3">
          {podiumOrder.map((entry) => {
            const rank = leaders.findIndex((l) => l.id === entry.id) + 1;
            const isFirst = rank === 1;
            const accent =
              rank === 1
                ? 'border-[#9a6518]/50 text-[#9a6518]'
                : rank === 2
                  ? 'border-[#0d6e4f]/50 text-[#0d6e4f]'
                  : 'border-[#0d6e4f]/40 text-[#0d6e4f]';
            return (
              <TiltCard
                key={entry.id}
                maxTilt={9}
                glowColor={
                  rank === 1
                    ? 'rgba(251, 191, 36, 0.2)'
                    : 'rgba(34, 211, 238, 0.16)'
                }
                className={`p-6 text-center ${accent} ${
                  isFirst ? 'md:pb-10 md:-translate-y-3' : ''
                }`}
              >
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-current bg-input-bg">
                  <Award className="h-6 w-6" />
                </div>
                <p className="font-mono-data text-xs uppercase tracking-[0.2em]">
                  Rank #{rank}
                </p>
                <h2 className="mt-2 truncate font-display text-xl font-semibold text-ink-primary">
                  {entry.username}
                </h2>
                <div className="mt-3 text-3xl font-semibold text-ink-primary">
                  <AnimatedCounter target={entry.points} />
                </div>
                <p className="mt-1 font-mono-data text-xs text-ink-secondary">
                  {entry.reports_count} reports submitted
                </p>
              </TiltCard>
            );
          })}
        </div>
      )}

      {/* Full Table */}
      <div className="bio-glass overflow-x-auto rounded-md border border-[#0f1419]/14">
        <table className="w-full min-w-[520px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#0f1419]/14 text-[11px] font-mono-data uppercase tracking-wider text-ink-muted">
              <th className="px-6 py-4">Rank</th>
              <th className="px-6 py-4">Steward</th>
              <th className="px-6 py-4 text-right">Reports</th>
              <th className="px-6 py-4 text-right">Points</th>
            </tr>
          </thead>
          <tbody>
            {leaders.map((entry, idx) => {
              const isMe = user && user.id === entry.id;
              return (
                <tr
                  key={entry.id}
                  className={`border-b border-[#0f1419]/12 last:border-b-0 transition-colors hover:bg-[#f5f6f5]/60 ${
                    isMe ? 'bg-[#0d6e4f]/8' : ''
                  }`}
                >
                  <td className="px-6 py-4 font-mono-data text-[#0d6e4f]">
                    #{idx + 1}
                  </td>
                  <td className="px-6 py-4 font-medium text-ink-primary">
                    {entry.username}
                    {isMe && (
                      <span className="ml-2 rounded-full border border-[#0d6e4f]/40 bg-[#0d6e4f]/10 px-2 py-0.5 text-[10px] font-mono-data text-[#0d6e4f]">
                        You
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right font-mono-data text-ink-secondary">
                    {entry.reports_count}
                  </td>
                  <td className="px-6 py-4 text-right font-mono-data font-semibold text-[#0d6e4f]">
                    {entry.points.toLocaleString()}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
};
