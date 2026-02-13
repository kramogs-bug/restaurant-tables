import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const SimpleCustomerView = () => {
  const [tables, setTables] = useState([]);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  const fetchTables = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/tables');
      setTables(response.data);
      setLastUpdate(new Date());
    } catch (error) {
      console.error('Error:', error);
    }
  };

  useEffect(() => {
    fetchTables();
    const interval = setInterval(fetchTables, 2000);
    return () => clearInterval(interval);
  }, []);

  const getTableColor = (status) => {
    if (status === 'available') return 'bg-green-500 border-green-600';
    if (status === 'occupied') return 'bg-red-500 border-red-600';
    if (status === 'reserved') return 'bg-yellow-400 border-yellow-500';
    return 'bg-gray-300 border-gray-400';
  };

  const getStatusBadgeColor = (status) => {
    if (status === 'available') return 'bg-green-600';
    if (status === 'occupied') return 'bg-red-600';
    if (status === 'reserved') return 'bg-yellow-500';
    return 'bg-gray-500';
  };

  const renderChairs = (capacity) => {
    const chairCount = capacity.includes('4-6') ? 6 : 10;
    const chairs = [];
    
    const chairStyles = "absolute w-1.5 h-1.5 sm:w-3 sm:h-3 lg:w-4 lg:h-4 bg-white rounded-sm border border-gray-300 shadow-sm z-0";

    const topChairs = Math.ceil(chairCount / 4);
    for (let i = 0; i < topChairs; i++) {
      chairs.push(
        <div 
          key={`top-${i}`} 
          className={`${chairStyles} -top-1 sm:-top-2 lg:-top-3`}
          style={{ left: `${20 + (i * 100 / topChairs)}%`, transform: 'translateX(-50%)' }} 
        />
      );
    }

    const bottomChairs = Math.ceil(chairCount / 4);
    for (let i = 0; i < bottomChairs; i++) {
      chairs.push(
        <div 
          key={`bottom-${i}`} 
          className={`${chairStyles} -bottom-1 sm:-bottom-2 lg:-bottom-3`}
          style={{ left: `${20 + (i * 100 / bottomChairs)}%`, transform: 'translateX(-50%)' }} 
        />
      );
    }

    return chairs;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-2 sm:p-4 lg:p-8 font-sans">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-3 sm:mb-6 lg:mb-8">
          <h1 className="text-lg sm:text-2xl lg:text-4xl font-bold text-gray-900">
            Table Availability
          </h1>
          <p className="text-green-600 text-[9px] sm:text-xs lg:text-sm font-medium mt-1">
            Live • {lastUpdate.toLocaleTimeString()}
          </p>
          <p className="text-gray-500 text-[8px] sm:text-[10px] mt-0.5">
            {tables.length} tables loaded
          </p>
        </div>

        {/* Legend */}
        <div className="bg-white rounded-lg shadow-sm p-2 sm:p-4 mb-3 sm:mb-6 border border-gray-200">
          <div className="flex gap-2 sm:gap-4 lg:gap-6 justify-center flex-wrap">
            <div className="flex items-center gap-1 sm:gap-2">
              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 lg:w-4 lg:h-4 bg-green-500 rounded"></div>
              <span className="text-[9px] sm:text-xs lg:text-sm text-gray-700 font-medium">Available</span>
            </div>
            <div className="flex items-center gap-1 sm:gap-2">
              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 lg:w-4 lg:h-4 bg-red-500 rounded"></div>
              <span className="text-[9px] sm:text-xs lg:text-sm text-gray-700 font-medium">Occupied</span>
            </div>
            <div className="flex items-center gap-1 sm:gap-2">
              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 lg:w-4 lg:h-4 bg-yellow-400 rounded"></div>
              <span className="text-[9px] sm:text-xs lg:text-sm text-gray-700 font-medium">Reserved</span>
            </div>
          </div>
        </div>

        {/* Restaurant Floor Container */}
        <div className="bg-white rounded-lg sm:rounded-xl shadow-sm p-2 sm:p-4 lg:p-8 border border-gray-200">
          
          {/* Floor Plan Label */}
          <div className="mb-2 sm:mb-4 text-center">
            <span className="text-gray-400 text-[8px] sm:text-[10px] uppercase tracking-wider font-bold">
              Restaurant Floor Plan
            </span>
          </div>

          {/* Map Container */}
          <div className="relative w-full mx-auto bg-gray-50 rounded-lg" 
               style={{ paddingBottom: '75%', maxWidth: '100%' }}>
            <div className="absolute inset-0 p-1 sm:p-2">
              {tables.map((table) => (
                <div
                  key={table.id}
                  className="absolute transition-all duration-300"
                  style={{
                    left: `${table.x}%`,
                    top: `${table.y}%`,
                    width: `${table.width}%`,
                    height: `${table.height}%`,
                  }}
                >
                  {/* Chairs */}
                  {renderChairs(table.capacity)}

                  {/* Table */}
                  <div
                    className={`w-full h-full ${getTableColor(table.status)}
                      rounded-md sm:rounded-lg lg:rounded-2xl 
                      border sm:border-2 lg:border-4 shadow-md
                      flex flex-col items-center justify-center
                      transition-transform hover:scale-105 relative z-10`}
                  >
                    <div className="text-center px-0.5 sm:px-1">
                      {/* Table Number */}
                      <div className="text-white font-black text-[10px] sm:text-base lg:text-2xl leading-none drop-shadow">
                        {table.number}
                      </div>
                      
                      {/* Capacity */}
                      <div className="text-white/90 text-[7px] sm:text-[9px] lg:text-xs font-medium mt-0.5 sm:mt-1 drop-shadow-sm">
                        {table.capacity}
                      </div>
                      
                      {/* Status Badge - Full Complete Text */}
                      <div className={`${getStatusBadgeColor(table.status)} text-white
                        text-[7px] sm:text-[9px] lg:text-[11px] 
                        px-1.5 sm:px-2.5 py-0.5 sm:py-1 mt-0.5 sm:mt-1
                        rounded sm:rounded-md lg:rounded-full 
                        font-bold uppercase tracking-tight sm:tracking-normal shadow-sm`}>
                        {table.status}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Helpful tip */}
          <p className="text-center text-gray-400 text-[8px] sm:text-[10px] mt-2 sm:mt-3">
            Updates automatically every 2 seconds
          </p>
        </div>

        {/* Footer - Admin Link */}
        <div className="text-center mt-4 sm:mt-6 pb-6 sm:pb-8">
          <Link
            to="/admin"
            className="inline-block bg-gray-900 hover:bg-gray-800 text-white 
                     text-[10px] sm:text-xs lg:text-sm 
                     px-4 py-2 sm:px-6 sm:py-2.5 
                     rounded-lg font-semibold uppercase tracking-wide
                     transition-all shadow-md hover:shadow-lg"
          >
            Admin Access →
          </Link>
        </div>

      </div>
    </div>
  );
};

export default SimpleCustomerView;