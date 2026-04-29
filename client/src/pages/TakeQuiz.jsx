import { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const TakeQuiz = () => {
  const { id } = useParams();
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  useEffect(() => {
    axios.get(`/api/quizzes/${id}`).then(res => setQuiz(res.data));
  }, [id]);

  const handleAnswer = (qIndex, optionIndex) => {
    setAnswers({ ...answers, [qIndex]: optionIndex });
  };

  const submitQuiz = () => {
    let count = 0;
    quiz.questions.forEach((q, i) => {
      if (answers[i] === q.correctAnswer) count++;
    });
    setScore(count);
  };

  if (!quiz) return <div className="loading">Loading Quiz...</div>;

  if (score !== null) {
    return (
      <div className="result-page">
        <h2>Quiz Result</h2>
        <div className="score-circle">
          <h1>{score} / {quiz.questions.length}</h1>
          <p>{score >= quiz.questions.length/2 ? "Passed!" : "Try Again!"}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="take-quiz">
      <h2>{quiz.title}</h2>
      {quiz.questions.map((q, i) => (
        <div key={i} className="quiz-question-card">
          <h4>{i + 1}. {q.questionText}</h4>
          <div className="options-list">
            {q.options.map((opt, j) => (
              <label key={j} className={`option-label ${answers[i] === j ? 'selected' : ''}`}>
                <input
                  type="radio" name={`q-${i}`} value={j}
                  checked={answers[i] === j}
                  onChange={() => handleAnswer(i, j)}
                />
                {opt}
              </label>
            ))}
          </div>
        </div>
      ))}
      <button onClick={submitQuiz} className="btn-submit-quiz">Submit Quiz</button>
    </div>
  );
};

export default TakeQuiz;