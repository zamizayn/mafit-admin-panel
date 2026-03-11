import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import SlotManagement from './pages/SlotManagement';
import Scheduling from './pages/Scheduling';
import AddSlot from './pages/AddSlot';
import Bookings from './pages/Bookings';
import Media from './pages/Media';
import Facility from './pages/Facility';
import AddFacility from './pages/AddFacility';
import Trainers from './pages/Trainers';
import EditTrainerSchedule from './pages/EditTrainerSchedule';
import Notification from './pages/Notification';
import Transactions from './pages/Transactions';
import Membership from './pages/Membership';
import Settings from './pages/Settings';
import CreateRole from './pages/CreateRole';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/slots" element={<SlotManagement />} />
        <Route path="/slots/scheduling" element={<Scheduling />} />
        <Route path="/slots/add" element={<AddSlot />} />
        <Route path="/bookings" element={<Bookings />} />
        <Route path="/media" element={<Media />} />
        <Route path="/facility" element={<Facility />} />
        <Route path="/facility/add" element={<AddFacility />} />
        <Route path="/trainers" element={<Trainers />} />
        <Route path="/trainers/schedule" element={<EditTrainerSchedule />} />
        <Route path="/notifications" element={<Notification />} />
        <Route path="/transactions" element={<Transactions />} />
        <Route path="/membership" element={<Membership />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/settings/add-role" element={<CreateRole />} />
        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
