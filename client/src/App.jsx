import { Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CreateQuiz from './pages/CreateQuiz';
import TakeQuiz from './pages/TakeQuiz';
import Navbar from './components/Navbar';
import StudentQuiz from './StudentQuiz';
function App() {
  const { isAuthenticated, loading } = useContext(AuthContext);

  if (loading) return <div className="loading-screen">Loading...</div>;

  return (
    <>
      {isAuthenticated && <Navbar />}
      <div className="container">
        <Routes>
          <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to="/" />} />
          <Route path="/register" element={!isAuthenticated ? <Register /> : <Navigate to="/" />} />
          
          {/* Protected Routes */}
          <Route path="/" element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} />
          <Route path="/create-quiz" element={isAuthenticated ? <CreateQuiz /> : <Navigate to="/login" />} />
          <Route path="/quiz/:id" element={isAuthenticated ? <TakeQuiz /> : <Navigate to="/login" />} />
          {/*<Route path="/student-quiz" element={isAuthenticated ? <StudentQuiz /> : <Navigate to="/login" />} />*/}
        </Routes>
      </div>
    </>
  );
}

export default App;