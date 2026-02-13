import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SimpleCustomerView from './pages/SimpleCustomerView';
import AdminView from './pages/AdminView';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<SimpleCustomerView />} />
        <Route path="/admin" element={<AdminView />} />
      </Routes>
    </Router>
  );
}

export default App;