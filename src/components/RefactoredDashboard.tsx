import Navigation from './Navigation';
import StatCards from './StatCards';
import DataTable from './DataTable';

const RefactoredDashboard = () => {
  // Data moved here to keep component clean
  const statsData = [
    { title: 'Total Users', value: '12,345', change: '↑ 12% from last month', trend: 'up' as const },
    { title: 'Revenue', value: '$84,291', change: '↑ 8% from last month', trend: 'up' as const },
    { title: 'Active Sessions', value: '1,847', change: '↓ 3% from last month', trend: 'down' as const },
    { title: 'Bounce Rate', value: '34.2%', change: '↓ 5% from last month', trend: 'up' as const },
  ];

  const tableData = [
    { user: 'john_doe', action: 'Login', date: '2024-01-15', status: 'Success' },
    { user: 'jane_smith', action: 'Logout', date: '2024-01-15', status: 'Success' },
    { user: 'bob_wilson', action: 'Failed Login', date: '2024-01-14', status: 'Failed' },
    { user: 'alice_brown', action: 'Password Change', date: '2024-01-14', status: 'Success' },
    { user: 'charlie_davis', action: 'Data Export', date: '2024-01-13', status: 'Success' },
  ];

  return (
    <div className="w-full bg-gray-100 min-h-screen">
      <Navigation title="Analytics Dashboard" />
      <StatCards stats={statsData} />
      <DataTable data={tableData} title="Recent Activity" />
    </div>
  );
};

export default RefactoredDashboard;