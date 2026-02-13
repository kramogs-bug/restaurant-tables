import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const AdminView = () => {
  const [tables, setTables] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      setIsAuthenticated(true);
      fetchTables();
    }
  }, []);

  useEffect(() => {
    if (!isAuthenticated) return;
    const interval = setInterval(fetchTables, 2000);
    return () => clearInterval(interval);
  }, [isAuthenticated]);

  const fetchTables = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/tables');
      setTables(response.data);
    } catch (error) {
      console.error('Error fetching tables:', error);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const response = await axios.post('http://localhost:8000/api/auth/login', {
        username,
        password,
      });
      localStorage.setItem('adminToken', response.data.access_token);
      setIsAuthenticated(true);
      fetchTables();
    } catch (error) {
      setError('Invalid username or password');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    setIsAuthenticated(false);
    navigate('/');
  };

  const handleStatusUpdate = async (tableId, newStatus) => {
    try {
      const token = localStorage.getItem('adminToken');
      await axios.put(
        `http://localhost:8000/api/tables/${tableId}`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      await fetchTables();
    } catch (error) {
      console.error('Error updating table:', error);
      if (error.response?.status === 401) {
        handleLogout();
      }
    }
  };

  const getTableColor = (status) => {
    if (status === 'available') return 'bg-green-600 border-green-700';
    if (status === 'occupied') return 'bg-red-600 border-red-700';
    if (status === 'reserved') return 'bg-yellow-500 border-yellow-600';
    return 'bg-gray-400 border-gray-500';
  };

  const getButtonClass = (table, status) => {
    const baseClass = "flex-1 py-2 px-2 rounded-lg text-xs sm:text-sm font-semibold transition-all";
    const isActive = table.status === status;
    
    if (status === 'available') {
      return `${baseClass} ${isActive ? 'bg-green-600 text-white' : 'bg-green-100 text-green-700 hover:bg-green-200'}`;
    }
    if (status === 'occupied') {
      return `${baseClass} ${isActive ? 'bg-red-600 text-white' : 'bg-red-100 text-red-700 hover:bg-red-200'}`;
    }
    if (status === 'reserved') {
      return `${baseClass} ${isActive ? 'bg-yellow-500 text-white' : 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'}`;
    }
    return baseClass;
  };

  // ================= LOGIN VIEW =================
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 sm:p-8 w-full max-w-md">
          <div className="text-center mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Admin Login</h2>
            <p className="text-gray-500 text-xs sm:text-sm mt-2">Manage restaurant tables</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-gray-700 text-xs font-semibold mb-2">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter username"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 text-xs font-semibold mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="••••••••"
                required
              />
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-600 text-xs sm:text-sm rounded-lg">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-gray-900 text-white py-3 rounded-lg hover:bg-gray-800 transition-colors font-semibold text-sm"
            >
              Login
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link to="/" className="text-xs text-blue-600 hover:text-blue-700 font-medium">
              ← Back to Customer View
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ================= ADMIN PANEL VIEW =================
  return (
    <div className="min-h-screen bg-gray-50 pb-8">
      {/* Top Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 px-3 py-3 sm:px-6 sm:py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">
            Admin Panel
          </h1>
          <button
            onClick={handleLogout}
            className="px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-medium bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 mt-4 sm:mt-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          
          {/* Table Layout Section */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white p-3 sm:p-5 rounded-xl shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm sm:text-base font-bold text-gray-900">Live Floor Plan</h2>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  <span className="text-[9px] sm:text-[10px] font-bold text-gray-400 uppercase">Live</span>
                </div>
              </div>
              
              {/* Legend */}
              <div className="bg-gray-50 rounded-lg p-3 mb-4">
                <div className="flex gap-3 sm:gap-4 justify-center flex-wrap text-xs sm:text-sm">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 bg-green-500 rounded"></div>
                    <span className="text-gray-700">Available</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 bg-red-500 rounded"></div>
                    <span className="text-gray-700">Occupied</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 bg-yellow-500 rounded"></div>
                    <span className="text-gray-700">Reserved</span>
                  </div>
                </div>
              </div>
              
              {/* Table Floor Plan */}
              <div className="relative w-full bg-gray-100 rounded-xl border-2 border-gray-300" 
                   style={{ paddingBottom: '70%' }}>
                <div className="absolute inset-0 p-2">
                  {tables.map((table) => (
                    <div
                      key={table.id}
                      className={`absolute ${getTableColor(table.status)} 
                                 rounded-lg sm:rounded-xl border-2 sm:border-4
                                 flex flex-col items-center justify-center
                                 transition-all cursor-pointer hover:scale-105 shadow-lg`}
                      style={{
                        left: `${table.x}%`,
                        top: `${table.y}%`,
                        width: `${table.width}%`,
                        height: `${table.height}%`,
                      }}
                      onClick={() => {
                        const statuses = ['available', 'occupied', 'reserved'];
                        const currentIndex = statuses.indexOf(table.status);
                        const nextStatus = statuses[(currentIndex + 1) % statuses.length];
                        handleStatusUpdate(table.id, nextStatus);
                      }}
                    >
                      <span className="text-white font-bold text-sm sm:text-xl md:text-2xl drop-shadow">
                        {table.number}
                      </span>
                      <span className="text-white text-[8px] sm:text-xs drop-shadow">
                        {table.capacity}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              
              <p className="text-xs text-gray-500 text-center mt-3">
                💡 Click any table to change status
              </p>
            </div>
          </div>

          {/* Quick Controls Section */}
          <div className="lg:col-span-1">
            <div className="sticky top-20">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm sm:text-base font-bold text-gray-900">Quick Controls</h2>
                <span className="text-[10px] sm:text-xs text-gray-500 font-medium">
                  {tables.length} Tables
                </span>
              </div>
              
              <div className="space-y-2 sm:space-y-3 max-h-[calc(100vh-160px)] overflow-y-auto">
                {tables.map((table) => (
                  <div key={table.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-3">
                    <div className="flex justify-between items-center mb-2">
                      <div>
                        <h4 className="font-bold text-gray-900 text-sm">{table.number}</h4>
                        <p className="text-[10px] sm:text-xs text-gray-500">{table.capacity}</p>
                      </div>
                      <div className={`px-2 py-0.5 rounded text-[10px] sm:text-xs font-bold ${
                        table.status === 'available' ? 'bg-green-100 text-green-700' :
                        table.status === 'occupied' ? 'bg-red-100 text-red-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {table.status.charAt(0).toUpperCase() + table.status.slice(1)}
                      </div>
                    </div>
                    
                    <div className="flex gap-1.5 sm:gap-2">
                      <button
                        onClick={() => handleStatusUpdate(table.id, 'available')}
                        className={getButtonClass(table, 'available')}
                      >
                        Available
                      </button>
                      <button
                        onClick={() => handleStatusUpdate(table.id, 'occupied')}
                        className={getButtonClass(table, 'occupied')}
                      >
                        Occupied
                      </button>
                      <button
                        onClick={() => handleStatusUpdate(table.id, 'reserved')}
                        className={getButtonClass(table, 'reserved')}
                      >
                        Reserved
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AdminView;