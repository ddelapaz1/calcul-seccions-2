import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import { BookOpen, Box, ClipboardList } from 'lucide-react';
import { AppLayout, type AppTabDefinition } from './components/AppLayout';
import { Installation3DViewer } from './components/Installation3DViewer';
import { PracticeSection } from './components/PracticeSection';
import { TheorySection } from './components/TheorySection';
import type { InstallationMethodId } from './data/itcBt19';
import './styles/app.css';

type PracticeTab = 'exercises' | 'theory' | 'viewer3d';

const TABS: AppTabDefinition<PracticeTab>[] = [
  { id: 'exercises', label: 'Exercicis aleatoris', icon: ClipboardList },
  { id: 'theory', label: 'Procediment i taules', icon: BookOpen },
  { id: 'viewer3d', label: 'Instal·lacions en 3D', icon: Box },
];

function PracticeApp() {
  const [activeTab, setActiveTab] = useState<PracticeTab>('exercises');
  const [viewerMethod, setViewerMethod] = useState<InstallationMethodId>('B1');

  function goTo(tab: PracticeTab) {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function viewMethod(method: InstallationMethodId) {
    setViewerMethod(method);
    goTo('viewer3d');
  }

  return (
    <AppLayout title="calcul_seccions_v2" tabs={TABS} activeTab={activeTab} onTabChange={goTo}>
      <div className="tab-panel" hidden={activeTab !== 'exercises'}>
        <PracticeSection onViewMethod={viewMethod} />
      </div>
      {activeTab === 'theory' && (
        <div className="tab-panel">
          <TheorySection
            primaryAction={{ label: 'Practicar amb un exercici', onClick: () => goTo('exercises') }}
            onGoToViewer={() => goTo('viewer3d')}
          />
        </div>
      )}
      {activeTab === 'viewer3d' && (
        <div className="tab-panel">
          <Installation3DViewer selectedMethod={viewerMethod} onSelectMethod={setViewerMethod} />
        </div>
      )}
    </AppLayout>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <PracticeApp />
  </React.StrictMode>
);
