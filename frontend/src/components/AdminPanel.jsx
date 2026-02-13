// frontend/src/components/AdminPanel.jsx
import { useState } from 'react';

const AdminPanel = ({ table, onUpdate }) => {
  const [isUpdating, setIsUpdating] = useState(false);

  const handleStatusChange = async (newStatus) => {
    setIsUpdating(true);
    await onUpdate(table.id, newStatus);
    setIsUpdating(false);
  };

  const getButtonClass = (status) => {
    const baseClass = "px-4 py-2 rounded text-white text-sm font-medium transition-colors";
    const isActive = table.status === status;
    
    switch (status) {
      case 'available':
        return `${baseClass} ${isActive ? 'bg-green-600' : 'bg-green-400 hover:bg-green-500'}`;
      case 'occupied':
        return `${baseClass} ${isActive ? 'bg-red-600' : 'bg-red-400 hover:bg-red-500'}`;
      case 'reserved':
        return `${baseClass} ${isActive ? 'bg-yellow-600' : 'bg-yellow-400 hover:bg-yellow-500'}`;
      default:
        return baseClass;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-4 mb-3">
      <div className="flex justify-between items-center mb-3">
        <div>
          <h4 className="font-semibold text-gray-800">{table.number}</h4>
          <p className="text-sm text-gray-500">{table.capacity}</p>
        </div>
        <div className={`px-3 py-1 rounded text-sm font-medium ${
          table.status === 'available' ? 'bg-green-100 text-green-800' :
          table.status === 'occupied' ? 'bg-red-100 text-red-800' :
          'bg-yellow-100 text-yellow-800'
        }`}>
          {table.status.charAt(0).toUpperCase() + table.status.slice(1)}
        </div>
      </div>
      
      <div className="flex gap-2">
        <button
          onClick={() => handleStatusChange('available')}
          disabled={isUpdating}
          className={getButtonClass('available')}
        >
          Available
        </button>
        <button
          onClick={() => handleStatusChange('occupied')}
          disabled={isUpdating}
          className={getButtonClass('occupied')}
        >
          Occupied
        </button>
        <button
          onClick={() => handleStatusChange('reserved')}
          disabled={isUpdating}
          className={getButtonClass('reserved')}
        >
          Reserved
        </button>
      </div>
    </div>
  );
};

export default AdminPanel;