import TableItem from './TableItem';

const TableLayout = ({ tables, onStatusChange, isAdmin }) => {
  if (!tables || tables.length === 0) {
    return (
      <div className="relative w-full bg-gray-50 rounded-lg shadow-lg p-8 text-center border-2 border-gray-300" 
           style={{ minHeight: '500px' }}>
        <p className="text-gray-500 text-lg">Loading tables...</p>
      </div>
    );
  }

  return (
    <div className="relative w-full bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl shadow-2xl border-4 border-gray-300" 
         style={{ paddingBottom: '70%' }}>
      <div className="absolute inset-0">
        {tables.map((table) => (
          <TableItem
            key={table.id}
            table={table}
            onStatusChange={onStatusChange}
            isAdmin={isAdmin}
          />
        ))}
      </div>
    </div>
  );
};

export default TableLayout;