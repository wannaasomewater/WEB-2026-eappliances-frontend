import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { FeedPage } from './pages/FeedPage';
import { GridPage } from './pages/GridPage';
import { AddPage } from './pages/AddPage';
import { LoginPage } from './pages/LoginPage';
import { BottomNav } from './components/BottomNav';

function App() {
  return (
    // Для HashRouter не нужен basename, он работает относительно корня
    <Router>
      <Routes>
        <Route path="/" element={<FeedPage />} />
        <Route path="/grid" element={<GridPage />} />
        <Route path="/add" element={<AddPage />} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>
      <BottomNav />
    </Router>
  );
}

export default App;
