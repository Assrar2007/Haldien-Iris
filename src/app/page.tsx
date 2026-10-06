import React from 'react';
import { Hero } from '@/components/sections/Hero';
import { HighlightsRail } from '@/components/sections/HighlightsRail';
import { ProductViewer } from '@/components/sections/ProductViewer';
import { SensorStory } from '@/components/sections/SensorStory';
import { ModelSelector } from '@/components/sections/ModelSelector';
import { IntelligenceSection } from '@/components/sections/IntelligenceSection';
import { EnduranceSection } from '@/components/sections/EnduranceSection';
import { ViewfinderSection } from '@/components/sections/ViewfinderSection';
import { LensEcosystem } from '@/components/sections/LensEcosystem';
import { ConnectivitySection } from '@/components/sections/ConnectivitySection';
import { Configurator } from '@/components/sections/Configurator';
import { CompareSection } from '@/components/sections/CompareSection';
import { OwnershipGrid } from '@/components/sections/OwnershipGrid';
import { ValuesSection } from '@/components/sections/ValuesSection';

export default function HomePage() {
  return (
    <>
      {/* 1. Hero (#overview - dark) */}
      <Hero />

      {/* 2. HighlightsRail (#highlights - dark) */}
      <HighlightsRail />

      {/* 3. ProductViewer (#explore - dark-2) */}
      <ProductViewer />

      {/* 4. SensorStory (#sensor - dark) */}
      <SensorStory />

      {/* 5. ModelSelector (#models - light) */}
      <ModelSelector />

      {/* 6. IntelligenceSection (#intelligence - dark-2) */}
      <IntelligenceSection />

      {/* 7. EnduranceSection (#endurance - dark) */}
      <EnduranceSection />

      {/* 8. ViewfinderSection (#viewfinder - dark-2) */}
      <ViewfinderSection />

      {/* 9. LensEcosystem (#lenses - dark) */}
      <LensEcosystem />

      {/* 10. ConnectivitySection (#connectivity - light-2) */}
      <ConnectivitySection />

      {/* 11. Configurator (#build - light) */}
      <Configurator />

      {/* 12. CompareSection (#compare - light-2) */}
      <CompareSection />

      {/* 13. OwnershipGrid (#why-halden - light) */}
      <OwnershipGrid />

      {/* 14. ValuesSection (#values - dark) */}
      <ValuesSection />
    </>
  );
}
