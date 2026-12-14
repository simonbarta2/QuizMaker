import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, XCircle, RotateCcw, Trophy } from 'lucide-react';

export default function PlayQuiz({ quiz, onBack }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const totalQuestions = quiz.questions.length;
  const currentQuestion = quiz.questions[currentIndex];
  const progressPercent = Math.round(((currentIndex + 1) / totalQuestions) * 100);

  const handleNext = () => {
    if (selectedOption === null) return;

    const isCorrect = selectedOption === currentQuestion.correctIndex;
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }

    if (currentIndex + 1 < totalQuestions) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setIsFinished(false);
  };

  if (isFinished) {
    const percentage = Math.round((score / totalQuestions) * 100);
    const wrongCount = totalQuestions - score;

    return (
      <div className="page-fade narrow-container">
        <div className="card results-card">
          <div className="trophy-circle">
            <Trophy size={36} />
          </div>
          <h1>Kvíz dokončen!</h1>
          <p className="results-subtitle">{quiz.title}</p>

          <div className="score-big">{percentage} %</div>

          <div className="progress-track" style={{ margin: '16px auto 24px', maxWidth: '360px' }}>
            <div className="progress-fill" style={{ width: `${percentage}%` }} />
          </div>

          <div className="results-stats">
            <div className="stat-box stat-correct">
              <CheckCircle2 size={20} />
              <span>Správně: <strong>{score}</strong></span>
            </div>
            <div className="stat-box stat-wrong">
              <XCircle size={20} />
              <span>Špatně: <strong>{wrongCount}</strong></span>
            </div>
          </div>

          <div className="results-actions">
            <button className="btn btn-secondary" onClick={handleRestart}>
              <RotateCcw size={18} />
              <span>Zkusit znovu</span>
            </button>
            <button className="btn btn-primary" onClick={onBack}>
              <span>Zpět na domů</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-fade narrow-container">
      <button className="btn-back" onClick={onBack}>
        <ArrowLeft size={18} />
        <span>Ukončit kvíz</span>
      </button>

      <div className="card play-card">
        <div className="play-header">
          <span className="badge">{quiz.category}</span>
          <span className="question-counter">
            Otázka {currentIndex + 1} z {totalQuestions}
          </span>
        </div>

        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
        </div>

        <h2 className="play-question-text">{currentQuestion.text}</h2>

        <div className="play-options">
          {currentQuestion.options.map((option, index) => (
            <button
              key={index}
              type="button"
              className={`play-option-btn ${selectedOption === index ? 'selected' : ''}`}
              onClick={() => setSelectedOption(index)}
            >
              <span className="option-letter">{String.fromCharCode(65 + index)}</span>
              <span>{option}</span>
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '24px' }}>
          <button
            className="btn btn-primary btn-lg"
            disabled={selectedOption === null}
            onClick={handleNext}
          >
            {currentIndex + 1 === totalQuestions ? 'Dokončit kvíz' : 'Další otázka'}
          </button>
        </div>
      </div>
    </div>
  );
}