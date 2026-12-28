import { Navigate, Route, Routes } from 'react-router-dom';
import { TriangleAlert } from 'lucide-react';
import { useApp } from './context/AppContext.jsx';
import Layout from './components/Layout.jsx';
import Dashboard from './pages/Dashboard.jsx';
import LearningPath from './pages/LearningPath.jsx';
import Courses from './pages/Courses.jsx';
import LevelPage from './pages/Level.jsx';
import LessonPage from './pages/Lesson.jsx';
import AssessmentPage from './pages/Assessment.jsx';
import Tasks from './pages/Tasks.jsx';
import Projects from './pages/Projects.jsx';
import ProjectDetail from './pages/ProjectDetail.jsx';
import Resources from './pages/Resources.jsx';
import CaseStudies from './pages/CaseStudies.jsx';
import Glossary from './pages/Glossary.jsx';
import Notes from './pages/Notes.jsx';
import Progress from './pages/Progress.jsx';
import Portfolio from './pages/Portfolio.jsx';
import SettingsPage from './pages/Settings.jsx';

function Boot({ error, retry }) {
  return (
    <div className="boot">
      <div className="boot-card" role={error ? 'alert' : 'status'}>
        {error ? (
          <>
            <TriangleAlert size={36} color="var(--warning)" aria-hidden="true" />
            <h1 style={{ fontSize: '1.4rem' }}>Can’t load the Academy</h1>
            <p className="muted">{error}</p>
            <p className="muted small">
              Start MongoDB, then run <code>npm run dev</code> in the <code>server</code> folder (it seeds the curriculum on first run).
            </p>
            <button type="button" className="btn primary" onClick={retry}>
              Try again
            </button>
          </>
        ) : (
          <>
            <div className="spinner" aria-hidden="true" />
            <p className="muted">Loading your Academy…</p>
          </>
        )}
      </div>
    </div>
  );
}

function NotFound() {
  return (
    <div className="empty">
      <h2>Page not found</h2>
      <a className="btn primary" href="/">
        Back to dashboard
      </a>
    </div>
  );
}

export default function App() {
  const { content, learner, error, reload } = useApp();
  if (!content || !learner) return <Boot error={error} retry={reload} />;
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="path" element={<LearningPath />} />
        <Route path="courses" element={<Courses />} />
        <Route path="courses/:slug" element={<LevelPage />} />
        <Route path="courses/:slug/lesson/:lessonId" element={<LessonPage />} />
        <Route path="courses/:slug/assessment" element={<AssessmentPage />} />
        <Route path="tasks" element={<Tasks />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/:id" element={<ProjectDetail />} />
        <Route path="resources" element={<Resources />} />
        <Route path="case-studies" element={<CaseStudies />} />
        <Route path="glossary" element={<Glossary />} />
        <Route path="notes" element={<Notes />} />
        <Route path="progress" element={<Progress />} />
        <Route path="portfolio" element={<Portfolio />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
