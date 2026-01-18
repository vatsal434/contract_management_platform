import { Link } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';

const Dashboard = () => {
  const { blueprints, contracts } = useApp();

  const activeContracts = contracts.filter(
    (c) => !['locked', 'revoked'].includes(c.status)
  );
  const pendingContracts = contracts.filter((c) =>
    ['created', 'approved', 'sent'].includes(c.status)
  );
  const signedContracts = contracts.filter((c) => c.status === 'signed' || c.status === 'locked');

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
          Contract Management Platform
        </h1>
        <p className="text-gray-600 mt-2">Manage your contract blueprints and contracts</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {/* Blueprints Card */}
        <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl shadow-xl p-6 text-white transform hover:scale-105 transition-transform duration-200">
          <h2 className="text-xl font-semibold mb-2">Blueprints</h2>
          <p className="text-4xl font-bold mb-4">{blueprints.length}</p>
          <Link
            to="/blueprints"
            className="text-blue-100 hover:text-white font-medium inline-flex items-center"
          >
            View All →
          </Link>
        </div>

        {/* Active Contracts Card */}
        <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl shadow-xl p-6 text-white transform hover:scale-105 transition-transform duration-200">
          <h2 className="text-xl font-semibold mb-2">Active Contracts</h2>
          <p className="text-4xl font-bold mb-4">{activeContracts.length}</p>
          <Link
            to="/contracts?filter=active"
            className="text-green-100 hover:text-white font-medium inline-flex items-center"
          >
            View All →
          </Link>
        </div>

        {/* Pending Contracts Card */}
        <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl shadow-xl p-6 text-white transform hover:scale-105 transition-transform duration-200">
          <h2 className="text-xl font-semibold mb-2">Pending Contracts</h2>
          <p className="text-4xl font-bold mb-4">{pendingContracts.length}</p>
          <Link
            to="/contracts?filter=pending"
            className="text-yellow-100 hover:text-white font-medium inline-flex items-center"
          >
            View All →
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <Link
              to="/blueprints/new"
              className="block w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 text-center font-medium shadow-md hover:shadow-lg transition-all duration-200"
            >
              Create New Blueprint
            </Link>
            <Link
              to="/contracts/new"
              className="block w-full px-4 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:from-green-700 hover:to-emerald-700 text-center font-medium shadow-md hover:shadow-lg transition-all duration-200"
            >
              Create New Contract
            </Link>
            <Link
              to="/contracts"
              className="block w-full px-4 py-3 bg-gradient-to-r from-gray-100 to-gray-200 border border-gray-300 text-gray-700 rounded-lg hover:from-gray-200 hover:to-gray-300 text-center font-medium transition-all duration-200"
            >
              View All Contracts
            </Link>
          </div>
        </div>

        {/* Recent Contracts */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Contracts</h2>
          {contracts.length === 0 ? (
            <p className="text-gray-500">No contracts yet.</p>
          ) : (
            <div className="space-y-3">
              {contracts
                .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                .slice(0, 5)
                .map((contract) => (
                  <Link
                    key={contract.id}
                    to={`/contracts/${contract.id}`}
                    className="block p-3 border border-gray-200 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200"
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-medium text-gray-900">{contract.name}</p>
                        <p className="text-sm text-gray-600">
                          {new Date(contract.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <span className="text-sm font-medium text-gray-600 capitalize">
                        {contract.status}
                      </span>
                    </div>
                  </Link>
                ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
