import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { ThresholdPage } from './pages/ThresholdPage';
import { SystemsPage } from './pages/SystemsPage';
import { PerspectivesPage } from './pages/PerspectivesPage';
import { ResumePage } from './pages/ResumePage';
import { ScrollRestoration } from './components/navigation/ScrollRestoration';
import { RouteTransitionProvider } from './motion/RouteTransitionProvider';

const CaseStudyPage = lazy(() =>
  import('./pages/CaseStudyPage').then((m) => ({ default: m.CaseStudyPage })),
);

const DevMotionLab = import.meta.env.DEV
  ? lazy(() => import('./lab/motion/MotionLab').then((m) => ({ default: m.MotionLab })))
  : null;

function App() {
  return (
    <>
      <ScrollRestoration />
      <RouteTransitionProvider>
        <Routes>
          <Route path="/" element={<ThresholdPage />} />
          <Route path="/systems" element={<SystemsPage />} />
          <Route
            path="/systems/:slug"
            element={
              <Suspense fallback={null}>
                <CaseStudyPage />
              </Suspense>
            }
          />
          <Route path="/perspectives" element={<PerspectivesPage />} />
          <Route path="/resume" element={<ResumePage />} />
          {import.meta.env.DEV && DevMotionLab && (
            <Route
              path="/__lab/motion"
              element={
                <Suspense fallback={null}>
                  <DevMotionLab />
                </Suspense>
              }
            />
          )}
          <Route path="*" element={<ThresholdPage />} />
        </Routes>
      </RouteTransitionProvider>
    </>
  );
}

export default App;
