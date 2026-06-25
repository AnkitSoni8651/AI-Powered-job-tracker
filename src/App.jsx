import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import JobFeed from './pages/JobFeed';
import Profile from './pages/Profile';
import Applications from './pages/Applications';
import ProtectedLayout from './components/layout/ProtectedLayout';
import JobTrackerLanding from './LandingPage/landing'; 
import Login from './pages/login'; // 

function App() {
  return (
    <Router>
      <Routes>
        {/* Default Route: Sabse pehle ye dikhega */}
        <Route path="/" element={<JobTrackerLanding />} />
        
        {/* Login Route */}
        <Route path="/login" element={<Login />} />
        
        {/* Protected Routes (Login ke baad access honge) */}
        <Route element={<ProtectedLayout />}>
          <Route path="/feed" element={<JobFeed />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/applications" element={<Applications />} />
        </Route>
        
        {}
        <Route path="*" element={
          <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
            <h1 className="text-4xl font-bold text-slate-800">404</h1>
            <p className="text-slate-500">Page Not Found</p>
            <a href="/" className="mt-4 text-blue-600 hover:underline">Go to Home</a>
          </div>
        } />
      </Routes>
    </Router>
  );
}

export default App;