import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Solutions } from './pages/Solutions';
import { PricingPage } from './pages/PricingPage';
import { Login } from './pages/auth/Login';
import { Register } from './pages/auth/Register';
import { Overview } from './pages/dashboard/Overview';
import { ProfileView } from './pages/dashboard/ProfileView';
import { LearningCatalog } from './pages/dashboard/learning/LearningCatalog';
import { CourseDetail } from './pages/dashboard/learning/CourseDetail';
import { CoursePlayer } from './pages/dashboard/learning/CoursePlayer';
import { ProjectsList } from './pages/dashboard/projects/ProjectsList';
import { ProjectLayout } from './pages/dashboard/projects/workspace/ProjectLayout';
import { ProjectDashboard } from './pages/dashboard/projects/workspace/ProjectDashboard';
import { ProjectTasks } from './pages/dashboard/projects/workspace/ProjectTasks';
import { ProjectTeam, ProjectEvidence } from './pages/dashboard/projects/workspace/ProjectTeamEvidence';
import { Mentorships, Wallet, Preferences } from './pages/dashboard/Placeholders';
import ScrollToTop from './components/layout/ScrollToTop';
import './index.css';

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Overview />} />
        <Route path="/dashboard/profile" element={<ProfileView />} />
        <Route path="/dashboard/learning" element={<LearningCatalog />} />
        <Route path="/dashboard/learning/:id" element={<CourseDetail />} />
        <Route path="/dashboard/learning/:id/play" element={<CoursePlayer />} />
        <Route path="/dashboard/projects" element={<ProjectsList />} />

        {/* Project Workspace Routes */}
        <Route path="/dashboard/projects/:id" element={<ProjectLayout />}>
          <Route index element={<ProjectDashboard />} />
          <Route path="tasks" element={<ProjectTasks />} />
          <Route path="team" element={<ProjectTeam />} />
          <Route path="evidence" element={<ProjectEvidence />} />
        </Route>

        <Route path="/dashboard/mentorships" element={<Mentorships />} />
        <Route path="/dashboard/wallet" element={<Wallet />} />
        <Route path="/dashboard/prefs" element={<Preferences />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
