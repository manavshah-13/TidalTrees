import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ArrowLeft } from 'lucide-react';
import { BioButton } from '../components/ui/BioButton';

export const NotFound: React.FC = () => {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-6 py-20 text-center">
      <div className="relative mb-8 flex h-24 w-24 items-center justify-center rounded-full border border-[#0f1419]/24 bg-[#0d6e4f]/8">
        <div className="absolute inset-0 rounded-full border border-[#0f1419]/24 animate-sonar" />
        <Compass className="h-10 w-10 text-[#0d6e4f]" />
      </div>
      <p className="font-mono-data text-sm tracking-[0.2em] text-[#0d6e4f]">SIGNAL LOST · 404</p>
      <h1 className="mt-3 font-display text-4xl font-semibold text-ink-primary sm:text-5xl">
        Drifted past the tidal line
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-secondary">
        The route you requested isn’t charted in the TidalTrees workspace. Return to the command center to continue monitoring coastal mangrove reports.
      </p>
      <div className="mt-8">
        <Link to="/" className="no-underline">
          <BioButton leftIcon={<ArrowLeft className="h-4 w-4" />}>
            Return to Command Center
          </BioButton>
        </Link>
      </div>
    </section>
  );
};
