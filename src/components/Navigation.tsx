interface NavigationProps {
  title: string;
}

const Navigation: React.FC<NavigationProps> = ({ title }) => {
  return (
    // Mobile-first navigation: full width, stacked on mobile
    <nav className="w-full bg-gray-800 text-white p-4">
      <h1 className="text-xl md:text-2xl font-bold">{title}</h1>
      {/* Navigation links: flex, wrap on mobile */}
      <div className="flex flex-wrap gap-4 mt-3">
        <a href="#" className="text-white hover:text-gray-300 transition-colors">Home</a>
        <a href="#" className="text-white hover:text-gray-300 transition-colors">Analytics</a>
        <a href="#" className="text-white hover:text-gray-300 transition-colors">Reports</a>
        <a href="#" className="text-white hover:text-gray-300 transition-colors">Settings</a>
      </div>
    </nav>
  );
};

export default Navigation;