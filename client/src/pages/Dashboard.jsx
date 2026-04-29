import { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Dashboard = () => {
  const [quizzes, setQuizzes] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchQuizzes = async () => {
      try {
        const res = await axios.get('/api/quizzes');
        setQuizzes(res.data);
      } catch (err) {
        toast.error("Failed to load quizzes");
      }
    };
    fetchQuizzes();
  }, []);

  const deleteQuiz = async (id) => {
    if(!window.confirm("Are you sure?")) return;
    try {
      await axios.delete(`/api/quizzes/${id}`);
      setQuizzes(quizzes.filter(q => q._id !== id));
      toast.success("Quiz deleted");
    } catch (err) {
      toast.error("Error deleting quiz");
    }
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Available Quizzes</h2>
        {user?.role === 'admin' && <Link to="/create-quiz" className="btn-create">+ Create Quiz</Link>}
      </div>

      <div className="quiz-list">
        {quizzes.length === 0 ? <p>No quizzes found.</p> : 
          quizzes.map(quiz => (
            <div key={quiz._id} className="quiz-card">
              <h3>{quiz.title}</h3>
              <p>{quiz.description}</p>
              <div className="card-footer">
                <span>{quiz.questions.length} Questions</span>
                <div className="actions">
                  <Link to={`/quiz/${quiz._id}`} className="btn-take">Take Quiz</Link>
                  {user?.role === 'admin' && (
                    <button onClick={() => deleteQuiz(quiz._id)} className="btn-delete">Delete</button>
                  )}
                </div>
              </div>
            </div>
          ))
        }
      </div>
    </div>
  );
};

export default Dashboard;