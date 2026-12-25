import React, { useEffect, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import MarkerClusterGroup from 'react-leaflet-cluster';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Report, SeverityType } from '../../types';

interface MapViewProps {
  reports: Report[];
  center?: [number, number];
  zoom?: number;
  height?: string;
  focusedReportId?: number | null;
  onSelectReport?: (report: Report) => void;
}

const SEVERITY_COLORS: Record<SeverityType, string> = {
  low: '#18473c',
  medium: '#9a6518',
  high: '#c05621',
  critical: '#b43a27',
};

function createAtlasMarkerIcon(severity: SeverityType, isFocused = false): L.DivIcon {
  const color = SEVERITY_COLORS[severity] || '#285463';
  const size = isFocused ? 22 : 14;
  const ring = isFocused
    ? `box-shadow: 0 0 0 5px rgba(24, 71, 60, 0.22), 0 2px 6px rgba(17, 29, 25, 0.4); transform: scale(1.18);`
    : '';
  return L.divIcon({
    className: '',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -10],
    html: `<div class="atlas-marker-dot" style="background:${color}; width:${size}px; height:${size}px; ${ring}"></div>`,
  });
}

interface GeoReport extends Report {
  latitude: number;
  longitude: number;
}

const MapCameraController: React.FC<{
  reports: GeoReport[];
  focusedReportId?: number | null;
}> = ({ reports, focusedReportId }) => {
  const map = useMap();

  useEffect(() => {
    if (!reports.length || !map) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (focusedReportId != null) {
      const target = reports.find((r) => r.id === focusedReportId);
      if (target) {
        map.setView([target.latitude, target.longitude], 8, {
          animate: !prefersReduced,
        });
        return;
      }
    }

    if (reports.length === 1) {
      map.setView([reports[0].latitude, reports[0].longitude], 8, {
        animate: !prefersReduced,
      });
      return;
    }

    const bounds = L.latLngBounds(
      reports.map((r) => [r.latitude, r.longitude] as [number, number])
    );
    map.fitBounds(bounds, {
      padding: [48, 48],
      maxZoom: 10,
      animate: !prefersReduced,
    });
  }, [map, reports, focusedReportId]);

  return null;
};

export const MapView: React.FC<MapViewProps> = ({
  reports,
  center = [19.5, 78.9],
  zoom = 4,
  height = '440px',
  focusedReportId = null,
  onSelectReport,
}) => {
  const geoReports = useMemo(
    () =>
      reports.filter(
        (r): r is GeoReport =>
          typeof r.latitude === 'number' &&
          typeof r.longitude === 'number' &&
          Number.isFinite(r.latitude) &&
          Number.isFinite(r.longitude)
      ),
    [reports]
  );

  const initialCenter = useMemo<[number, number]>(() => {
    if (geoReports.length > 0 && center[0] === 19.5 && center[1] === 78.9) {
      return [geoReports[0].latitude, geoReports[0].longitude];
    }
    return center;
  }, [geoReports, center]);

  return (
    <div
      className="relative w-full overflow-hidden border border-[#111d19]/16 bg-[#e6e3da]"
      style={{ height }}
    >
      <MapContainer
        center={initialCenter}
        zoom={zoom}
        scrollWheelZoom={true}
        className="h-full w-full z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        />
        <MapCameraController reports={geoReports} focusedReportId={focusedReportId} />
        <MarkerClusterGroup chunkedLoading>
          {geoReports.map((report) => (
            <Marker
              key={report.id}
              position={[report.latitude, report.longitude]}
              icon={createAtlasMarkerIcon(report.severity, report.id === focusedReportId)}
              eventHandlers={{
                click: () => {
                  onSelectReport?.(report);
                },
              }}
            >
              <Popup>
                <div className="min-w-[200px] space-y-1 text-[#111d19]">
                  <p className="font-mono-data text-[10px] uppercase tracking-wider text-[#5d6e67]">
                    {report.severity} · {report.status}
                  </p>
                  <p className="font-display text-lg leading-snug">{report.title}</p>
                  <p className="text-xs text-[#3f514b]">{report.location}</p>
                  <p className="font-mono-data text-[10px] text-[#5d6e67]">
                    {report.latitude.toFixed(4)}, {report.longitude.toFixed(4)}
                  </p>
                </div>
              </Popup>
            </Marker>
          ))}
        </MarkerClusterGroup>
      </MapContainer>
    </div>
  );
};

export default MapView;
