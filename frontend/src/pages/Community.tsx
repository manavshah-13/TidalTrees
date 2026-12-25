import React, { useEffect, useState } from 'react';
import { Users, MapPin, Shield, Info } from 'lucide-react';
import { api } from '../api/client';
import type { Guardian, Report } from '../types';
import { DEMO_GUARDIANS, DEMO_REPORTS } from '../data/demoData';
import { TiltCard } from '../components/ui/TiltCard';
import { StatusBadge } from '../components/ui/StatusBadge';
import { SkeletonGrid } from '../components/ui/Skeleton';

export const Community: React.FC = () => {
  const [reports, setReports] = useState<Report[]>([]);
  const [guardians, setGuardians] = useState<Guardian[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDemoMode, setIsDemoMode] = useState(false);

  useEffect(() => {
    let active = true;
    const load = async () => {
      setLoading(true);
      try {
        const [repRes, guardRes] = await Promise.all([
          api.get('/api/reports'),
          api.get('/api/guardians'),
        ]);
        const repList = Array.isArray(repRes.data)
          ? repRes.data
          : Array.isArray(repRes.data?.reports)
            ? repRes.data.reports
            : [];
        const guardList = Array.isArray(guardRes.data)
          ? guardRes.data
          : Array.isArray(guardRes.data?.guardians)
            ? guardRes.data.guardians
            : [];
        if (active) {
          setReports(repList.length > 0 ? repList : DEMO_REPORTS);
          setGuardians(guardList.length > 0 ? guardList : DEMO_GUARDIANS);
          setIsDemoMode(repList.length === 0 && guardList.length === 0);
        }
      } catch {
        if (active) {
          setReports(DEMO_REPORTS);
          setGuardians(DEMO_GUARDIANS);
          setIsDemoMode(true);
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-14">
      <div className="max-w-2xl">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#0d6e4f]/30 bg-[#0d6e4f]/8 px-3 py-1">
          <Users className="h-3.5 w-3.5 text-[#0d6e4f]" />
          <span className="font-mono-data text-[11px] uppercase tracking-[0.16em] text-[#0d6e4f]">
            Field Stewardship Network
          </span>
        </div>
        <h1 className="font-display text-3xl font-semibold text-ink-primary sm:text-4xl">
          Community dispatches & guardians
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
          Shared shoreline observations alongside regional mangrove protection units collaborating on rapid verification.
        </p>
      </div>

      {isDemoMode && (
        <div className="flex items-center gap-2 rounded-xl border border-[#9a6518]/35 bg-[#f4ece0] px-4 py-2.5 text-xs text-[#6e460d]">
          <Info className="h-4 w-4 shrink-0 text-[#9a6518]" />
          <span>Showing clearly labeled sample dispatches and units while the API is offline.</span>
        </div>
      )}

      {/* Regional Guardians */}
      <div>
        <h2 className="mb-5 font-display text-2xl font-semibold text-ink-primary">
          Regional protection units
        </h2>
        <div className="grid gap-5 md:grid-cols-3">
          {guardians.map((g) => (
            <TiltCard key={g.id} className="p-6" glowColor="rgba(52, 211, 153, 0.16)">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#0d6e4f]/10 text-[#0d6e4f] border border-[#0d6e4f]/30">
                <Shield className="h-5 w-5" />
              </div>
              <h3 className="font-display text-lg font-semibold text-ink-primary">
                {g.name}
              </h3>
              {g.location && (
                <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-ink-secondary">
                  <MapPin className="h-3.5 w-3.5 text-[#0d6e4f]" />
                  {g.location}
                </p>
              )}
              <p className="mt-3 font-mono-data text-xs text-[#0d6e4f]">{g.contact}</p>
            </TiltCard>
          ))}
        </div>
      </div>

      {/* Field Dispatch Feed */}
      <div>
        <h2 className="mb-5 font-display text-2xl font-semibold text-ink-primary">
          Latest community reports
        </h2>
        {loading ? (
          <SkeletonGrid count={6} />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reports.map((report) => (
              <TiltCard key={report.id} className="p-5 flex flex-col">
                <div className="flex items-center justify-between gap-2">
                  <StatusBadge kind={report.severity} pulse={report.severity === 'critical'} />
                  <StatusBadge kind={report.status} />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-ink-primary">
                  {report.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {report.description}
                </p>
                <div className="mt-auto pt-4 flex items-center justify-between text-xs text-ink-muted border-t border-[#0f1419]/12">
                  <span className="inline-flex items-center gap-1.5 truncate">
                    <MapPin className="h-3.5 w-3.5 text-[#0d6e4f]" />
                    <span className="truncate">{report.location}</span>
                  </span>
                  <span className="font-mono-data shrink-0">#{report.id}</span>
                </div>
              </TiltCard>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
