interface StatCard {
  title: string;
  value: string | number;
  change: string;
  trend: 'up' | 'down';
}

interface StatCardsProps {
  stats: StatCard[];
}

const StatCards: React.FC<StatCardsProps> = ({ stats }) => {
  return (
    // MOBILE-FIRST: grid-cols-1 (1 column on phones)
    // MD BREAKPOINT: md:grid-cols-2 (2 columns on tablets)
    // LG BREAKPOINT: lg:grid-cols-4 (4 columns on desktops)
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4">
      {stats.map((stat, index) => (
        <div key={index} className="bg-white rounded-lg shadow-md p-5">
          <h3 className="text-gray-500 text-sm font-medium">{stat.title}</h3>
          <p className="text-3xl font-bold text-gray-800 mt-2">{stat.value}</p>
          <p className={`text-sm mt-2 ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
            {stat.change}
          </p>
        </div>
      ))}
    </div>
  );
};

export default StatCards;