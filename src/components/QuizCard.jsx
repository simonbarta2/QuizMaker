import React from 'react';
import { Play, Trash2 } from 'lucide-react';

export default function QuizCard({ quiz, onStart, onDelete }) {
  return (
    <div className="card quiz-card">
      <div className="quiz-card-top">
        <span className="badge">{quiz.category}</span>
        <span className="question-count">{quiz.questions.length} otázek</span>
      </div>

      <h3>{quiz.title}</h3>
      <p className="quiz-desc">{quiz.description}</p>

      <div className="quiz-card-actions">
        <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => onStart(quiz)}>
          <Play size={16} />
          <span>Spustit</span>
        </button>
        <button
          className="btn-icon-danger"
          onClick={() => onDelete(quiz.id)}
          title="Smazat kvíz"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}