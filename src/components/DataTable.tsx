interface TableRow {
  user: string;
  action: string;
  date: string;
  status: string;
}

interface DataTableProps {
  data: TableRow[];
  title: string;
}

const DataTable: React.FC<DataTableProps> = ({ data, title }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-5 m-4">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">{title}</h2>
      {/* overflow-x-auto allows table to scroll ONLY if needed - this is acceptable */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {data.map((row, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-sm text-gray-900">{row.user}</td>
                <td className="px-4 py-3 text-sm text-gray-600">{row.action}</td>
                <td className="px-4 py-3 text-sm text-gray-500">{row.date}</td>
                <td className="px-4 py-3 text-sm">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    row.status === 'Success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {row.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataTable;