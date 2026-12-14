import React from 'react';
import { PlusCircle, LayoutGrid } from 'lucide-react';
import QuizCard from '../components/QuizCard';

export default function Dashboard({ quizzes, onCreateNew, onStartQuiz, onDeleteQuiz }) {
  return (
    <div className="page-fade">
      <section className="hero-banner">
        <div>
          <h1>Vytvoř si vlastní kvíz</h1>
          <p>
            Vytvářej přehledné kvízy během chvilky, procvičuj znalosti a sleduj své výsledky.
          </p>
        </div>
        <button className="btn btn-primary btn-lg" onClick={onCreateNew}>
          <PlusCircle size={20} />
          <span>Vytvořit nový kvíz</span>
        </button>
      </section>

      <section className="quizzes-section">
        <div className="section-header">
          <h2>Dostupné kvízy ({quizzes.length})</h2>
        </div>

        {quizzes.length === 0 ? (
          <div className="card empty-state">
            <LayoutGrid size={44} className="empty-icon" />
            <h3>Zatím zde nejsou žádné kvízy</h3>
            <p>
              Vytvoř si svůj první kvíz kliknutím na tlačítko níže.
            </p>
            <button className="btn btn-primary" onClick={onCreateNew}>
              <PlusCircle size={18} />
              <span>Vytvořit první kvíz</span>
            </button>
          </div>
        ) : (
          <div className="quiz-grid">
            {quizzes.map((quiz) => (
              <QuizCard
                key={quiz.id}
                quiz={quiz}
                onStart={onStartQuiz}
                onDelete={onDeleteQuiz}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}