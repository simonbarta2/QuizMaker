import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import CreateQuiz from './pages/CreateQuiz';
import PlayQuiz from './pages/PlayQuiz';

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [activeQuiz, setActiveQuiz] = useState(null);

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('quizmaker_theme') === 'dark';
  });

  const [quizzes, setQuizzes] = useState(() => {
    const saved = localStorage.getItem('quizmaker_quizzes');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
    localStorage.setItem('quizmaker_theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('quizmaker_quizzes', JSON.stringify(quizzes));
  }, [quizzes]);

  const handleAddQuiz = (newQuiz) => {
    setQuizzes((prev) => [newQuiz, ...prev]);
    setCurrentPage('dashboard');
  };

  const handleDeleteQuiz = (id) => {
    if (window.confirm('Opravdu chcete tento kvíz smazat?')) {
      setQuizzes((prev) => prev.filter((quiz) => quiz.id !== id));
    }
  };

  const handleStartQuiz = (quiz) => {
    setActiveQuiz(quiz);
    setCurrentPage('play');
  };

  return (
    <div className="app-wrapper">
      <Navbar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode((prev) => !prev)}
      />

      <main className="container main-content">
        {currentPage === 'dashboard' && (
          <Dashboard
            quizzes={quizzes}
            onCreateNew={() => setCurrentPage('create')}
            onStartQuiz={handleStartQuiz}
            onDeleteQuiz={handleDeleteQuiz}
          />
        )}

        {currentPage === 'create' && (
          <CreateQuiz
            onSave={handleAddQuiz}
            onCancel={() => setCurrentPage('dashboard')}
          />
        )}

        {currentPage === 'play' && activeQuiz && (
          <PlayQuiz
            quiz={activeQuiz}
            onBack={() => setCurrentPage('dashboard')}
          />
        )}
      </main>
    </div>
  );
}