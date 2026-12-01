import React, { useState } from 'react';
import { BookOpen, Box, Calculator, ClipboardCheck } from 'lucide-react';
import { InstallationMethodId } from './data/itcBt19';
import { AppLayout, type AppTabDefinition } from './components/AppLayout';
import { TheorySection } from './components/TheorySection';
import { CalculatorSection, DEFAULT_INPUT, applyMethodToInput } from './components/CalculatorSection';
import { ExercisesSection } from './components/ExercisesSection';
import { Installation3DViewer, ViewerCalcContext, viewerContextFromResult } from './components/Installation3DViewer';
import { CalculationInput, CalculationResult } from './engine/calculator';

type AppTab = 'theory' | 'calculator' | 'exercises' | 'viewer3d';

const TABS: AppTabDefinition<AppTab>[] = [
  { id: 'theory', label: 'Procediment i taules', icon: BookOpen },
  { id: 'calculator', label: 'Calculadora pas a pas', icon: Calculator },
  { id: 'exercises', label: 'Exercicis aleatoris', icon: ClipboardCheck },
  { id: 'viewer3d', label: 'Instal·lacions en 3D', icon: Box },
];

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>('theory');
  const [viewerMethod, setViewerMethod] = useState<InstallationMethodId>('B1');
  // Dades de la calculadora a nivell d'App: es conserven en canviar de pestanya i el visor 3D les pot modificar
  const [calcInput, setCalcInput] = useState<CalculationInput>(DEFAULT_INPUT);
  // Últim cas enviat al visor 3D (activa el mapa tèrmic)
  const [viewerContext, setViewerContext] = useState<ViewerCalcContext | null>(null);

  const goTo = (tab: AppTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const inspectResultIn3D = (result: CalculationResult, source: ViewerCalcContext['source']) => {
    setViewerMethod(result.input.method);
    setViewerContext(result.valid ? viewerContextFromResult(result, source) : null);
    goTo('viewer3d');
  };

  const calculateWithMethod = (method: InstallationMethodId) => {
    setCalcInput((prev) => applyMethodToInput(prev, method));
    goTo('calculator');
  };

  return (
    <AppLayout title="ITC-BT-19 · Càlcul de Seccions" tabs={TABS} activeTab={activeTab} onTabChange={goTo}>
      <div className="tab-panel" key={activeTab}>
        {activeTab === 'theory' && (
          <TheorySection
            primaryAction={{ label: 'Provar la calculadora', onClick: () => goTo('calculator') }}
            onGoToViewer={() => goTo('viewer3d')}
          />
        )}
        {activeTab === 'calculator' && (
          <CalculatorSection
            input={calcInput}
            onInputChange={setCalcInput}
            onInspectIn3D={(result) => inspectResultIn3D(result, 'calculadora')}
          />
        )}
        {activeTab === 'viewer3d' && (
          <Installation3DViewer
            selectedMethod={viewerMethod}
            onSelectMethod={setViewerMethod}
            calcContext={viewerContext}
            onClearCalcContext={() => setViewerContext(null)}
            onCalculateWithMethod={calculateWithMethod}
          />
        )}
      </div>
      {/* Els exercicis es mantenen muntats (amagats) perquè no es perdi l'exercici en curs en anar al 3D */}
      <div className={activeTab === 'exercises' ? 'tab-panel' : undefined} style={activeTab === 'exercises' ? undefined : { display: 'none' }}>
        <ExercisesSection onInspectIn3D={(result) => inspectResultIn3D(result, 'exercici')} />
      </div>
    </AppLayout>
  );
};

export default App;
