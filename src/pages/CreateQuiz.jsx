import React, { useState } from 'react';
import { ArrowLeft, Plus, Trash2, AlertCircle } from 'lucide-react';

const emptyQuestion = () => ({
  text: '',
  options: ['', '', '', ''],
  correctIndex: 0,
});

export default function CreateQuiz({ onSave, onCancel }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Všeobecné znalosti');
  const [questions, setQuestions] = useState([emptyQuestion()]);
  const [error, setError] = useState('');

  const handleQuestionTextChange = (qIndex, value) => {
    const updated = [...questions];
    updated[qIndex].text = value;
    setQuestions(updated);
  };

  const handleOptionChange = (qIndex, optIndex, value) => {
    const updated = [...questions];
    updated[qIndex].options[optIndex] = value;
    setQuestions(updated);
  };

  const handleCorrectChange = (qIndex, optIndex) => {
    const updated = [...questions];
    updated[qIndex].correctIndex = optIndex;
    setQuestions(updated);
  };

  const addQuestion = () => {
    setQuestions([...questions, emptyQuestion()]);
  };

  const removeQuestion = (qIndex) => {
    if (questions.length === 1) return;
    setQuestions(questions.filter((_, index) => index !== qIndex));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      setError('Vyplňte prosím název kvízu i krátký popis.');
      return;
    }

    for (let i = 0; i < questions.length; i++) {
      if (!questions[i].text.trim()) {
        setError(`Vyplňte zadání u otázky č. ${i + 1}.`);
        return;
      }
      if (questions[i].options.some((opt) => !opt.trim())) {
        setError(`Vyplňte všechny 4 možnosti odpovědí u otázky č. ${i + 1}.`);
        return;
      }
    }

    setError('');
    onSave({
      id: Date.now().toString(),
      title: title.trim(),
      description: description.trim(),
      category,
      questions,
    });
  };

  return (
    <div className="page-fade narrow-container">
      <button className="btn-back" onClick={onCancel}>
        <ArrowLeft size={18} />
        <span>Zpět na přehled</span>
      </button>

      <h1 style={{ marginBottom: '20px' }}>Vytvořit nový kvíz</h1>

      <form onSubmit={handleSubmit}>
        <div className="card form-section" style={{ marginBottom: '24px' }}>
          <h2>Základní informace</h2>

          {error && (
            <div className="alert alert-error">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          <div className="form-group">
            <label>Název kvízu *</label>
            <input
              type="text"
              placeholder="Např. Hlavní města Evropy"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Krátký popis *</label>
            <input
              type="text"
              placeholder="O čem tento kvíz je?"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>Kategorie</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="Všeobecné znalosti">Všeobecné znalosti</option>
              <option value="IT a programování">IT a programování</option>
              <option value="Zeměpis">Zeměpis</option>
              <option value="Historie">Historie</option>
              <option value="Filmy a hry">Filmy a hry</option>
            </select>
          </div>
        </div>

        <div className="questions-list">
          {questions.map((q, qIndex) => (
            <div key={qIndex} className="card question-editor">
              <div className="question-editor-header">
                <h3>Otázka {qIndex + 1}</h3>
                {questions.length > 1 && (
                  <button
                    type="button"
                    className="btn-icon-danger"
                    onClick={() => removeQuestion(qIndex)}
                    title="Odebrat otázku"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>

              <div className="form-group">
                <input
                  type="text"
                  placeholder="Zadejte znění otázky..."
                  value={q.text}
                  onChange={(e) => handleQuestionTextChange(qIndex, e.target.value)}
                />
              </div>

              <p className="options-hint">Vyplňte 4 možnosti a označte správnou odpověď:</p>

              <div className="options-grid">
                {q.options.map((opt, optIndex) => (
                  <div
                    key={optIndex}
                    className={`option-input-row ${q.correctIndex === optIndex ? 'is-correct' : ''}`}
                  >
                    <input
                      type="radio"
                      name={`correct-${qIndex}`}
                      checked={q.correctIndex === optIndex}
                      onChange={() => handleCorrectChange(qIndex, optIndex)}
                      title="Označit jako správnou odpověď"
                    />
                    <input
                      type="text"
                      placeholder={`Odpověď ${optIndex + 1}`}
                      value={opt}
                      onChange={(e) => handleOptionChange(qIndex, optIndex, e.target.value)}
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="form-footer-actions">
          <button type="button" className="btn btn-secondary" onClick={addQuestion}>
            <Plus size={18} />
            <span>Přidat další otázku</span>
          </button>

          <button type="submit" className="btn btn-primary btn-lg">
            Uložit kvíz
          </button>
        </div>
      </form>
    </div>
  );
}