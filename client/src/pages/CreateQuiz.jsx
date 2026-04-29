import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const CreateQuiz = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [questions, setQuestions] = useState([
    { questionText: '', options: ['', '', '', ''], correctAnswer: 0 }
  ]);
  const navigate = useNavigate();

  const handleQuestionChange = (index, field, value) => {
    const newQuestions = [...questions];
    if (field === 'questionText') {
      newQuestions[index].questionText = value;
    } else if (field.startsWith('option')) {
      const optIndex = parseInt(field.split('-')[1]);
      newQuestions[index].options[optIndex] = value;
    } else if (field === 'correct') {
      newQuestions[index].correctAnswer = parseInt(value);
    }
    setQuestions(newQuestions);
  };

  const addQuestion = () => {
    setQuestions([...questions, { questionText: '', options: ['', '', '', ''], correctAnswer: 0 }]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/quizzes', { title, description, questions });
      toast.success("Quiz Created!");
      navigate('/');
    } catch (err) {
      toast.error("Failed to create quiz");
    }
  };

  return (
    <div className="create-quiz">
      <h2>Create New Quiz</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Quiz Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)}></textarea>
        
        {questions.map((q, i) => (
          <div key={i} className="question-block">
            <h4>Question {i + 1}</h4>
            <input type="text" placeholder="Question Text" value={q.questionText} 
              onChange={(e) => handleQuestionChange(i, 'questionText', e.target.value)} required />
            
            <div className="options-grid">
              {q.options.map((opt, j) => (
                <div key={j} className="option-input">
                  <input type="radio" name={`correct-${i}`} checked={q.correctAnswer === j} 
                    onChange={() => handleQuestionChange(i, 'correct', j)} />
                  <input type="text" placeholder={`Option ${j + 1}`} value={opt}
                    onChange={(e) => handleQuestionChange(i, `option-${j}`, e.target.value)} required />
                </div>
              ))}
            </div>
          </div>
        ))}
        
        <button type="button" onClick={addQuestion} className="btn-secondary">Add Question</button>
        <button type="submit" className="btn-primary">Save Quiz</button>
      </form>
    </div>
  );
};

export default CreateQuiz;