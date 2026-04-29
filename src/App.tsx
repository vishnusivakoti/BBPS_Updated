import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import PayBills from './pages/PayBills';
import Transactions from './pages/Transactions';
import Complaints from './pages/Complaints';
import RegisterComplaint from './components/RegisterComplaint';
import TrackComplaint from './components/TrackComplaint';
import UserProfile from './pages/UserProfile';
import './index.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Auth />} />
        <Route path="/register" element={<Auth />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/paybills" element={<PayBills />} />
        <Route path="/transactions" element={<Transactions />} />
        <Route path="/complaints" element={<Complaints />} />
        <Route path="/register-complaint" element={<RegisterComplaint />} />
        <Route path="/track-complaint" element={<TrackComplaint />} />
        <Route path="/profile" element={<UserProfile />} />
      </Routes>
    </Router>
  );
}

export default App;
