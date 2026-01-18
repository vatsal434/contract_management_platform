import { Link, useLocation } from 'react-router-dom';

const Layout = ({ children }) => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex">
              <Link to="/" className="flex items-center px-2 py-2 text-xl font-bold text-white">
                Contract Platform
              </Link>
              <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                <Link
                  to="/"
                  className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors ${
                    isActive('/') && location.pathname === '/'
                      ? 'border-white text-white font-semibold'
                      : 'border-transparent text-blue-100 hover:border-blue-200 hover:text-white'
                  }`}
                >
                  Dashboard
                </Link>
                <Link
                  to="/blueprints"
                  className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors ${
                    isActive('/blueprints')
                      ? 'border-white text-white font-semibold'
                      : 'border-transparent text-blue-100 hover:border-blue-200 hover:text-white'
                  }`}
                >
                  Blueprints
                </Link>
                <Link
                  to="/contracts"
                  className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors ${
                    isActive('/contracts')
                      ? 'border-white text-white font-semibold'
                      : 'border-transparent text-blue-100 hover:border-blue-200 hover:text-white'
                  }`}
                >
                  Contracts
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="py-6">{children}</main>
    </div>
  );
};

export default Layout;
