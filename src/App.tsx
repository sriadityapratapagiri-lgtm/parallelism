import { useState } from 'react';
import LandingPage from './pages/LandingPage';
import TaskParallelism from './pages/TaskParallelism';
import DataParallelism from './pages/DataParallelism';

function App() {
  const [currentPage, setCurrentPage] = useState<'landing' | 'task' | 'data'>('landing');

  return (
    <div className="min-h-screen">
      {currentPage === 'landing' && <LandingPage onNavigate={setCurrentPage} />}
      {currentPage === 'task' && <TaskParallelism onNavigate={setCurrentPage} />}
      {currentPage === 'data' && <DataParallelism onNavigate={setCurrentPage} />}
    </div>
  );
}

export default App;
