import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { VacancyList } from './components/VacancyList';
import { VacancyPage } from './pages/VacancyPage';
import { ErrorPage } from './pages/ErrorPage';

export default function App() {
  return (
    <Router>
      <div style={{ minHeight: '100vh', backgroundColor: '#F7F8FA' }}>
        <Header />
        <Routes>
          <Route path="/" element={<VacancyList />} />
          <Route path="/vacancies" element={<VacancyList />} />
          <Route path="/vacancies/:id" element={<VacancyPage />} />
          <Route path="/vacancies/moscow" element={<VacancyList city="1" />} />
          <Route
            path="/vacancies/petersburg"
            element={<VacancyList city="2" />}
          />
          <Route path="*" element={<ErrorPage />} />
        </Routes>
      </div>
    </Router>
  );
}
