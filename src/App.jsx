import { Routes, Route } from 'react-router-dom';
import ServiceList from './pages/ServiceList';
import ServiceDetails from './pages/ServiceDetails';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Routes>
        <Route path="/" element={<ServiceList />} />
        <Route path="/:id/details" element={<ServiceDetails />} />
      </Routes>
    </div>
  );
}

export default App;