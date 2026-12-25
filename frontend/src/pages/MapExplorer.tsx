import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  Filter,
  X,
  MapPin,
  Plus,
  RotateCcw,
  ScanEye,
  Info,
} from 'lucide-react';
import { api } from '../api/client';
import type { Report } from '../types';
import { DEMO_REPORTS } from '../data/demoData';
import { useFilterStore, type FilterSeverity, type FilterStatus } from '../store/useFilterStore';
import { MapView } from '../components/map/MapView';
import { BioButton } from '../components/ui/BioButton';
import { StatusBadge } from '../components/ui/StatusBadge';

interface MapExplorerProps {
  onOpenReportModal: () => void;
}

export const MapExplorer: React.FC<MapExplorerProps> = ({ onOpenReportModal }) => {
  const [reports, setReports] = useState<Report[]>([]);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const {
    severity,
    status,
    searchTerm,
    setSeverity,
    setStatus,
    setSearchTerm,
    resetFilters,
  } = useFilterStore();

  useEffect(() => {
    let active = true;
    const load = async () => {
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
      }
    };
    load();
    return () => {
      active = false;
    };
  }, []);

  const filteredReports = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return reports.filter((r) => {
      if (severity !== 'all' && r.severity !== severity) return false;
      if (status !== 'all' && r.status !== status) return false;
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
  }, [reports, severity, status, searchTerm]);

  return (
    <div className="relative h-[calc(100vh-4rem)] min-h-[580px] w-full overflow-hidden bg-abyss">
      {/* Fullscreen Dark Ocean Map */}
      <div className="absolute inset-0">
        <MapView
          reports={filteredReports}
          height="100%"
          zoom={3}
          onSelectReport={(report) => setSelectedReport(report)}
        />
      </div>

      {/* Floating Left Filter HUD */}
      <aside className="bio-glass-strong absolute left-4 top-4 z-[420] w-[calc(100%-2rem)] max-w-xs rounded-md p-4 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-[#0d6e4f]" />
            <h1 className="font-display text-base font-semibold text-ink-primary">
              Geospatial Explorer
            </h1>
          </div>
          <span className="font-mono-data rounded-full border border-[#0f1419]/20 bg-[#0d6e4f]/8 px-2 py-0.5 text-[11px] text-[#0d6e4f]">
            {filteredReports.length} pins
          </span>
        </div>

        {isDemoMode && (
          <div className="flex items-start gap-2 rounded-lg border border-[#9a6518]/35 bg-[#f4ece0] px-2.5 py-1.5 text-[11px] text-[#6e460d]">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9a6518]" />
            <span>Demo preview pins (backend offline)</span>
          </div>
        )}

        <div className="relative">
          <label htmlFor="map-search" className="sr-only">
            Search reports by region or threat
          </label>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            id="map-search"
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search region or threat..."
            className="w-full rounded-xl border border-[#0f1419]/16 bg-input-bg/90 py-2 pl-9 pr-3 text-base sm:text-xs text-ink-primary placeholder-ink-muted focus:border-[#0d6e4f]/70 focus-visible:outline-2 focus-visible:outline-[#0d6e4f] focus-visible:outline-offset-0"
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label
              htmlFor="map-severity-filter"
              className="mb-1 block text-[10px] font-medium uppercase tracking-wider text-ink-muted"
            >
              Severity
            </label>
            <select
              id="map-severity-filter"
              value={severity}
              onChange={(e) => setSeverity(e.target.value as FilterSeverity)}
              className="w-full rounded-xl border border-[#0f1419]/16 bg-input-bg/90 px-2.5 py-2 text-base sm:text-xs text-ink-primary focus:border-[#0d6e4f]/70 focus-visible:outline-2 focus-visible:outline-[#0d6e4f] focus-visible:outline-offset-0"
            >
              <option value="all">All</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>
          <div>
            <label
              htmlFor="map-status-filter"
              className="mb-1 block text-[10px] font-medium uppercase tracking-wider text-ink-muted"
            >
              Status
            </label>
            <select
              id="map-status-filter"
              value={status}
              onChange={(e) => setStatus(e.target.value as FilterStatus)}
              className="w-full rounded-xl border border-[#0f1419]/16 bg-input-bg/90 px-2.5 py-2 text-base sm:text-xs text-ink-primary focus:border-[#0d6e4f]/70 focus-visible:outline-2 focus-visible:outline-[#0d6e4f] focus-visible:outline-offset-0"
            >
              <option value="all">All</option>
              <option value="pending">Pending</option>
              <option value="validated">Validated</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>

        {filteredReports.length === 0 && (
          <div className="rounded-xl border border-[#0f1419]/16 bg-input-bg/80 p-3 text-xs text-ink-secondary">
            No incidents match the current filters.{' '}
            <button
              type="button"
              onClick={resetFilters}
              className="font-medium text-[#0d6e4f] hover:underline cursor-pointer"
            >
              Clear filters
            </button>
          </div>
        )}

        <div className="flex items-center gap-2">
          <BioButton
            size="sm"
            onClick={onOpenReportModal}
            leftIcon={<Plus className="h-3.5 w-3.5" />}
            className="flex-1"
          >
            New Pin
          </BioButton>
          <BioButton
            size="sm"
            variant="secondary"
            onClick={resetFilters}
            aria-label="Reset filters"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </BioButton>
        </div>
      </aside>

      {/* Slide-in Right Inspector Drawer */}
      {selectedReport && (
        <aside className="bio-glass-strong absolute bottom-4 right-4 z-[420] w-[calc(100%-2rem)] max-w-sm rounded-md p-5 sm:bottom-auto sm:top-4 animate-page-enter">
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              <StatusBadge
                kind={selectedReport.severity}
                pulse={selectedReport.severity === 'critical'}
              />
              <StatusBadge kind={selectedReport.status} />
            </div>
            <button
              type="button"
              onClick={() => setSelectedReport(null)}
              aria-label="Close inspector"
              className="flex h-11 w-11 sm:h-9 sm:w-9 items-center justify-center rounded-xl text-ink-secondary hover:bg-[#f5f6f5] hover:text-ink-primary cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <h2 className="mt-4 font-display text-xl font-semibold text-ink-primary">
            {selectedReport.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
            {selectedReport.description}
          </p>

          <div className="mt-4 space-y-2 rounded-xl border border-[#0f1419]/14 bg-input-bg/70 p-3.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-ink-muted">
                <MapPin className="h-3.5 w-3.5 text-[#0d6e4f]" />
                Location
              </span>
              <span className="text-right font-medium text-ink-primary">
                {selectedReport.location}
              </span>
            </div>
            {typeof selectedReport.latitude === 'number' &&
              typeof selectedReport.longitude === 'number' && (
                <div className="flex items-center justify-between">
                  <span className="text-ink-muted">Coordinates</span>
                  <span className="font-mono-data text-[#0d6e4f]">
                    {selectedReport.latitude.toFixed(4)}, {selectedReport.longitude.toFixed(4)}
                  </span>
                </div>
              )}
            {typeof selectedReport.ai_confidence === 'number' && (
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-ink-muted">
                  <ScanEye className="h-3.5 w-3.5 text-[#0d6e4f]" />
                  AI Confidence
                </span>
                <span className="font-mono-data text-[#0d6e4f]">
                  {Math.round(selectedReport.ai_confidence * 100)}%
                </span>
              </div>
            )}
          </div>
        </aside>
      )}
    </div>
  );
};
