const TableItem = ({ table, onStatusChange, isAdmin }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'available':
        return 'bg-green-500 hover:bg-green-600 border-green-600';
      case 'occupied':
        return 'bg-red-500 hover:bg-red-600 border-red-600';
      case 'reserved':
        return 'bg-yellow-500 hover:bg-yellow-600 border-yellow-600';
      default:
        return 'bg-gray-300 border-gray-400';
    }
  };

  const handleClick = () => {
    if (!isAdmin) return;
    
    const statuses = ['available', 'occupied', 'reserved'];
    const currentIndex = statuses.indexOf(table.status);
    const nextStatus = statuses[(currentIndex + 1) % statuses.length];
    onStatusChange(table.id, nextStatus);
  };

  return (
    <div
      className={`absolute rounded-xl ${getStatusColor(table.status)} 
                 transition-all duration-300 flex flex-col items-center justify-center
                 ${isAdmin ? 'cursor-pointer hover:scale-105' : 'cursor-default'}
                 border-4 shadow-xl`}
      style={{
        left: `${table.x}%`,
        top: `${table.y}%`,
        width: `${table.width}%`,
        height: `${table.height}%`,
      }}
      onClick={handleClick}
    >
      <span className="text-white font-bold text-2xl drop-shadow-lg">{table.number}</span>
      <span className="text-white text-sm mt-1 drop-shadow-md">{table.capacity}</span>
    </div>
  );
};

export default TableItem;