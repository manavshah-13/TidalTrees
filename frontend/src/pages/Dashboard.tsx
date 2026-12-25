import React, { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Plus,
  Search,
  ScanEye,
  Users,
  Trophy,
  ArrowRight,
  Info,
} from 'lucide-react';
import { api } from '../api/client';
import type { Report, SeverityType } from '../types';
import { DEMO_REPORTS } from '../data/demoData';
import { BioButton } from '../components/ui/BioButton';
import { StatusBadge } from '../components/ui/StatusBadge';

const MapView = lazy(() =>
  import('../components/map/MapView').then((m) => ({ default: m.MapView }))
);

interface DashboardProps {
  onOpenReportModal: () => void;
  onOpenAuthModal: () => void;
}

const SEVERITY_TABS: Array<{ value: 'all' | SeverityType; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'critical', label: 'Critical' },
  { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' },
  { value: 'low', label: 'Low' },
];

export const Dashboard: React.FC<DashboardProps> = ({
  onOpenReportModal,
  onOpenAuthModal,
}) => {
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [severityFilter, setSeverityFilter] = useState<'all' | SeverityType>('all');
  const [query, setQuery] = useState('');
  const [focusedReportId, setFocusedReportId] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    const loadReports = async () => {
      setLoading(true);
      try {
        const res = await api.get('/api/reports');
        const list = Array.isArray(res.data)
          ? res.data
          : Array.isArray(res.data?.reports)
            ? res.data.reports
            : [];
        if (active) {
          if (list.length > 0) {
            setReports(list);
            setIsDemoMode(false);
          } else {
            setReports(DEMO_REPORTS);
            setIsDemoMode(true);
          }
        }
      } catch {
        if (active) {
          setReports(DEMO_REPORTS);
          setIsDemoMode(true);
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    loadReports();
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return reports.filter((r) => {
      if (severityFilter !== 'all' && r.severity !== severityFilter) return false;
      if (
        q &&
        !r.title.toLowerCase().includes(q) &&
        !r.location.toLowerCase().includes(q) &&
        !r.description.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [reports, severityFilter, query]);

  const counts = useMemo(
    () => ({
      total: reports.length,
      validated: reports.filter((r) => r.status === 'validated').length,
      urgent: reports.filter((r) => r.severity === 'critical' || r.severity === 'high').length,
    }),
    [reports]
  );

  return (
    <div className="bg-white text-[#0f1419]">
      {/* ================================================================
          1. COMPACT PRODUCT HEADER & INLINE CONTROLS
          ================================================================ */}
      <section className="border-b border-[#e2e5e3] bg-[#f5f6f5]">
        <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-1">
              <h1 className="text-2xl font-semibold tracking-tight text-[#0f1419] sm:text-3xl">
                Mangrove incident monitor
              </h1>
              <p className="text-sm text-[#4a5552]">
                {counts.total} incidents logged · {counts.validated} validated ·{' '}
                <span className={counts.urgent > 0 ? 'text-[#b42318] font-medium' : ''}>
                  {counts.urgent} high/critical
                </span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <BioButton
                onClick={onOpenReportModal}
                leftIcon={<Plus className="h-4 w-4" />}
              >
                Report incident
              </BioButton>
              <Link to="/ai-validation" className="no-underline">
                <BioButton variant="secondary" leftIcon={<ScanEye className="h-4 w-4" />}>
                  Analyze photo
                </BioButton>
              </Link>
              <button
                type="button"
                onClick={onOpenAuthModal}
                className="px-2.5 py-2 text-sm text-[#4a5552] hover:text-[#0f1419] cursor-pointer sm:hidden"
              >
                Sign in
              </button>
            </div>
          </div>

          {isDemoMode && (
            <div className="mt-4 flex items-center gap-2 rounded-md border border-[#f0d9a8] bg-[#fef6e7] px-3 py-2 text-xs text-[#7c490d]">
              <Info className="h-4 w-4 shrink-0 text-[#b77014]" />
              <span>
                Backend API unavailable — showing sample preview reports. Connect the FastAPI server for live PostGIS data.
              </span>
            </div>
          )}
        </div>
      </section>

      {/* ================================================================
          2. LIVE SPLIT-PANE WORKSPACE (MAP + FILTERABLE INCIDENT LIST)
          ================================================================ */}
      <section className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6">
        <div className="grid gap-0 overflow-hidden rounded-lg border border-[#e2e5e3] lg:grid-cols-12">
          {/* Interactive Map Pane */}
          <div className="relative bg-[#e9ecea] lg:col-span-8 min-h-[420px] lg:min-h-[580px]">
            <Suspense
              fallback={
                <div className="flex h-full min-h-[420px] items-center justify-center text-xs text-[#4a5552]">
                  Loading map…
                </div>
              }
            >
              <MapView
                reports={filtered}
                height="100%"
                zoom={3}
                focusedReportId={focusedReportId}
                onSelectReport={(report) => setFocusedReportId(report.id)}
              />
            </Suspense>
          </div>

          {/* Right Incident Feed Pane */}
          <div className="flex max-h-[580px] flex-col border-t border-[#e2e5e3] bg-white lg:col-span-4 lg:border-l lg:border-t-0">
            {/* Search & Severity Filters */}
            <div className="space-y-3 border-b border-[#e2e5e3] p-4">
              <div className="relative">
                <label htmlFor="home-incident-search" className="sr-only">
                  Search incidents
                </label>
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6c7773]" />
                <input
                  id="home-incident-search"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search location or threat…"
                  className="bio-input pl-9"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by severity">
                {SEVERITY_TABS.map((tab) => {
                  const active = severityFilter === tab.value;
                  return (
                    <button
                      key={tab.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setSeverityFilter(tab.value);
                        setFocusedReportId(null);
                      }}
                      className={`rounded-md px-2.5 py-1 text-xs font-medium cursor-pointer transition-colors ${
                        active
                          ? 'bg-[#0f1419] text-white'
                          : 'bg-[#f5f6f5] text-[#4a5552] hover:bg-[#e8ebe9]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
                {focusedReportId !== null && (
                  <button
                    type="button"
                    onClick={() => setFocusedReportId(null)}
                    className="ml-auto text-xs font-medium text-[#0d6e4f] hover:underline cursor-pointer"
                  >
                    Reset map
                  </button>
                )}
              </div>
            </div>

            {/* Scrollable Incident List */}
            <div className="flex-1 divide-y divide-[#eceeea] overflow-y-auto">
              {loading ? (
                <div className="p-6 text-xs text-[#6c7773]">Loading incidents…</div>
              ) : filtered.length === 0 ? (
                <div className="p-6 text-center space-y-2">
                  <p className="text-sm font-medium text-[#0f1419]">No matching reports</p>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setSeverityFilter('all');
                    }}
                    className="text-xs font-medium text-[#0d6e4f] hover:underline cursor-pointer"
                  >
                    Clear filters
                  </button>
                </div>
              ) : (
                filtered.map((item) => {
                  const active = item.id === focusedReportId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setFocusedReportId(active ? null : item.id)}
                      className={`block w-full px-4 py-3.5 text-left transition-colors cursor-pointer ${
                        active ? 'bg-[#edf7f3]' : 'hover:bg-[#f5f6f5]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <StatusBadge kind={item.severity} />
                        <StatusBadge kind={item.status} />
                      </div>
                      <h2 className="mt-2 text-sm font-semibold leading-snug text-[#0f1419]">
                        {item.title}
                      </h2>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#4a5552]">
                        {item.description}
                      </p>
                      <div className="mt-2 flex items-center justify-between gap-2 text-[11px] text-[#6c7773]">
                        <span className="inline-flex items-center gap-1 truncate">
                          <MapPin className="h-3 w-3 shrink-0" />
                          <span className="truncate">{item.location}</span>
                        </span>
                        {typeof item.ai_confidence === 'number' && (
                          <span className="font-mono-data shrink-0 text-[#0d6e4f]">
                            AI {Math.round(item.ai_confidence * 100)}%
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            <div className="border-t border-[#e2e5e3] bg-[#f5f6f5] px-4 py-2.5 flex items-center justify-between text-xs">
              <span className="text-[#4a5552]">Showing {filtered.length} of {reports.length}</span>
              <Link
                to="/map"
                className="inline-flex items-center gap-1 font-medium text-[#0d6e4f] hover:underline no-underline"
              >
                Full map <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          3. DIRECT TOOL LINKS
          ================================================================ */}
      <section className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6">
        <div className="grid gap-4 md:grid-cols-3">
          <Link
            to="/ai-validation"
            className="group rounded-lg border border-[#e2e5e3] bg-white p-5 no-underline transition-colors hover:border-[#0d6e4f]/50 hover:bg-[#f5f6f5]"
          >
            <ScanEye className="h-5 w-5 text-[#0d6e4f]" />
            <h3 className="mt-3 text-base font-semibold text-[#0f1419]">
              AI Photo Analysis
            </h3>
            <p className="mt-1 text-sm text-[#4a5552]">
              Upload a mangrove photo for Gemini 1.5 Flash threat screening with magic-byte validation.
            </p>
            <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#0d6e4f]">
              Open tool <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>

          <Link
            to="/community"
            className="group rounded-lg border border-[#e2e5e3] bg-white p-5 no-underline transition-colors hover:border-[#0d6e4f]/50 hover:bg-[#f5f6f5]"
          >
            <Users className="h-5 w-5 text-[#0d6e4f]" />
            <h3 className="mt-3 text-base font-semibold text-[#0f1419]">
              Regional Guardians
            </h3>
            <p className="mt-1 text-sm text-[#4a5552]">
              Browse community field dispatches and coastal protection unit contacts.
            </p>
            <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#0d6e4f]">
              View directory <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>

          <Link
            to="/leaderboard"
            className="group rounded-lg border border-[#e2e5e3] bg-white p-5 no-underline transition-colors hover:border-[#0d6e4f]/50 hover:bg-[#f5f6f5]"
          >
            <Trophy className="h-5 w-5 text-[#0d6e4f]" />
            <h3 className="mt-3 text-base font-semibold text-[#0f1419]">
              Contributor Rankings
            </h3>
            <p className="mt-1 text-sm text-[#4a5552]">
              Redis-cached leaderboard tracking verified reports and stewardship points.
            </p>
            <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#0d6e4f]">
              See rankings <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
};
