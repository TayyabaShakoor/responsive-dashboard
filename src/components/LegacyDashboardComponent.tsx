// This is the BROKEN desktop-only component - DO NOT EDIT YET
// It violates every responsive design rule in the mandate

interface LegacyDashboardProps {
  title?: string;
}

const LegacyDashboardComponent: React.FC<LegacyDashboardProps> = ({ 
  title = "Analytics Dashboard" 
}) => {
  // Hardcoded inline styles - these are BAD and must be removed
  const containerStyle = {
    width: '1200px',
    padding: '20px',
    margin: '0 auto',
    backgroundColor: '#f5f5f5',
    fontFamily: 'Arial, sans-serif'
  };

  const cardStyle = {
    width: '350px',
    padding: '15px',
    margin: '10px',
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    display: 'inline-block'
  };

  const tableStyle = {
    width: '100%',
    borderCollapse: 'collapse' as const,
    overflowX: 'auto' as const,
    display: 'block'
  };

  const thStyle = {
    border: '1px solid #ddd',
    padding: '12px',
    backgroundColor: '#f2f2f2',
    textAlign: 'left' as const
  };

  const tdStyle = {
    border: '1px solid #ddd',
    padding: '12px'
  };

  const navStyle = {
    backgroundColor: '#333',
    color: 'white',
    padding: '15px',
    marginBottom: '20px'
  };

  return (
    <div style={containerStyle}>
      {/* Navigation - Hardcoded pixel widths */}
      <div style={navStyle}>
        <h1 style={{ margin: 0, fontSize: '24px' }}>{title}</h1>
        <div style={{ marginTop: '10px' }}>
          <a href="#" style={{ color: 'white', marginRight: '20px', textDecoration: 'none' }}>Home</a>
          <a href="#" style={{ color: 'white', marginRight: '20px', textDecoration: 'none' }}>Analytics</a>
          <a href="#" style={{ color: 'white', marginRight: '20px', textDecoration: 'none' }}>Reports</a>
          <a href="#" style={{ color: 'white', textDecoration: 'none' }}>Settings</a>
        </div>
      </div>

      {/* Stats Cards Section */}
      <div>
        <div style={cardStyle}>
          <h3>Total Users</h3>
          <p style={{ fontSize: '28px', fontWeight: 'bold' }}>12,345</p>
          <p style={{ color: 'green' }}>↑ 12% from last month</p>
        </div>
        <div style={cardStyle}>
          <h3>Revenue</h3>
          <p style={{ fontSize: '28px', fontWeight: 'bold' }}>$84,291</p>
          <p style={{ color: 'green' }}>↑ 8% from last month</p>
        </div>
        <div style={cardStyle}>
          <h3>Active Sessions</h3>
          <p style={{ fontSize: '28px', fontWeight: 'bold' }}>1,847</p>
          <p style={{ color: 'red' }}>↓ 3% from last month</p>
        </div>
        <div style={cardStyle}>
          <h3>Bounce Rate</h3>
          <p style={{ fontSize: '28px', fontWeight: 'bold' }}>34.2%</p>
          <p style={{ color: 'green' }}>↓ 5% from last month</p>
        </div>
      </div>

      {/* Data Table Section */}
      <div style={{ marginTop: '30px', backgroundColor: 'white', padding: '20px', borderRadius: '8px' }}>
        <h2>Recent Activity</h2>
        <div style={{ overflowX: 'auto' }}>
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={thStyle}>User</th>
                <th style={thStyle}>Action</th>
                <th style={thStyle}>Date</th>
                <th style={thStyle}>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr><td style={tdStyle}>john_doe</td><td style={tdStyle}>Login</td><td style={tdStyle}>2024-01-15</td><td style={tdStyle}>Success</td></tr>
              <tr><td style={tdStyle}>jane_smith</td><td style={tdStyle}>Logout</td><td style={tdStyle}>2024-01-15</td><td style={tdStyle}>Success</td></tr>
              <tr><td style={tdStyle}>bob_wilson</td><td style={tdStyle}>Failed Login</td><td style={tdStyle}>2024-01-14</td><td style={tdStyle}>Failed</td></tr>
              <tr><td style={tdStyle}>alice_brown</td><td style={tdStyle}>Password Change</td><td style={tdStyle}>2024-01-14</td><td style={tdStyle}>Success</td></tr>
              <tr><td style={tdStyle}>charlie_davis</td><td style={tdStyle}>Data Export</td><td style={tdStyle}>2024-01-13</td><td style={tdStyle}>Success</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default LegacyDashboardComponent;