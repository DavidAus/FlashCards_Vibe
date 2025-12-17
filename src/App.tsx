import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { CategorySelectionPage } from './pages/CategorySelectionPage';
import { StudySessionPage } from './pages/StudySessionPage';
import { QuizSelectionPage } from './pages/QuizSelectionPage';
import { StatsPage } from './pages/StatsPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/study" element={<CategorySelectionPage />} />
        <Route path="/study/:category" element={<StudySessionPage />} />
        <Route path="/quiz" element={<QuizSelectionPage />} />
        <Route path="/stats" element={<StatsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
