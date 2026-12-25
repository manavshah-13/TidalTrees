import React from 'react';
import { Link } from 'react-router-dom';

interface FooterProps {
  onOpenReportModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenReportModal }) => {
  return (
    <footer className="mt-16 border-t border-[#e2e5e3] bg-[#f5f6f5]">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-4 py-8 text-xs text-[#4a5552] sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <span className="font-semibold text-[#0f1419]">TidalTrees</span>
          <Link to="/map" className="hover:text-[#0f1419] no-underline text-[#4a5552]">Map</Link>
          <Link to="/ai-validation" className="hover:text-[#0f1419] no-underline text-[#4a5552]">AI Analysis</Link>
          <Link to="/community" className="hover:text-[#0f1419] no-underline text-[#4a5552]">Community</Link>
          <Link to="/leaderboard" className="hover:text-[#0f1419] no-underline text-[#4a5552]">Leaderboard</Link>
          <Link to="/contact" className="hover:text-[#0f1419] no-underline text-[#4a5552]">Contact</Link>
          <button
            type="button"
            onClick={onOpenReportModal}
            className="text-[#0d6e4f] font-medium hover:underline cursor-pointer"
          >
            Report incident
          </button>
        </div>
        <div className="font-mono-data text-[11px] text-[#6c7773]">
          PostGIS SRID 4326 · HackOut Conservation Initiative
        </div>
      </div>
    </footer>
  );
};
