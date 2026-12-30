import React, { useState } from 'react';
import { JourneyRoadmap } from '../components/JourneyRoadmap';
import { Experience } from '../components/Experience';
import { Education } from '../components/Education';
import { CertificationsTree } from '../components/CertificationsTree';
import { Certifications } from '../components/Certifications';

export const ExperiencePage: React.FC = () => {
  const [journeyView, setJourneyView] = useState<'roadmap' | 'cards'>('roadmap');
  const [certView, setCertView] = useState<'tree' | 'grid'>('tree');

  return (
    <div className="pt-16">
      <JourneyRoadmap viewMode={journeyView} onViewModeChange={setJourneyView} />

      {journeyView === 'cards' && (
        <>
          <Education />
          <Experience />
        </>
      )}

      <CertificationsTree viewMode={certView} onViewModeChange={setCertView} />
      {certView === 'grid' && <Certifications hideHeader />}
    </div>
  );
};

export default ExperiencePage;
