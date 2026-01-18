import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import StatusBadge from '../components/StatusBadge';

const ContractList = () => {
  const { contracts, deleteContract } = useApp();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const filter = searchParams.get('filter') || 'all';

  const getFilteredContracts = () => {
    switch (filter) {
      case 'active':
        return contracts.filter((c) => !['locked', 'revoked'].includes(c.status));
      case 'pending':
        return contracts.filter((c) =>
          ['created', 'approved', 'sent'].includes(c.status)
        );
      case 'signed':
        return contracts.filter((c) => ['signed', 'locked'].includes(c.status));
      default:
        return contracts;
    }
  };

  const filteredContracts = getFilteredContracts();

  const handleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      deleteContract(id);
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Contracts</h1>
          <p className="text-gray-600 mt-2">Manage your contracts</p>
        </div>
        <Link
          to="/contracts/new"
          className="px-6 py-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:from-green-700 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-green-500 shadow-md hover:shadow-lg transition-all duration-200"
        >
          + Create Contract
        </Link>
      </div>

      {/* Filters */}
      <div className="mb-6 flex gap-2">
        <Link
          to="/contracts"
          className={`px-4 py-2 rounded-lg transition-all duration-200 ${
            filter === 'all'
              ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md'
              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100'
          }`}
        >
          All
        </Link>
        <Link
          to="/contracts?filter=active"
          className={`px-4 py-2 rounded-lg transition-all duration-200 ${
            filter === 'active'
              ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-md'
              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100'
          }`}
        >
          Active
        </Link>
        <Link
          to="/contracts?filter=pending"
          className={`px-4 py-2 rounded-lg transition-all duration-200 ${
            filter === 'pending'
              ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-md'
              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100'
          }`}
        >
          Pending
        </Link>
        <Link
          to="/contracts?filter=signed"
          className={`px-4 py-2 rounded-lg transition-all duration-200 ${
            filter === 'signed'
              ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md'
              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100'
          }`}
        >
          Signed
        </Link>
      </div>

      {filteredContracts.length === 0 ? (
        <div className="bg-white rounded-xl shadow-lg p-12 text-center border border-gray-100">
          <p className="text-gray-500 text-lg mb-4">No contracts found.</p>
          <Link
            to="/contracts/new"
            className="inline-block px-6 py-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:from-green-700 hover:to-emerald-700 shadow-md hover:shadow-lg transition-all duration-200"
          >
            Create Your First Contract
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contract Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Blueprint
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Created Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredContracts.map((contract) => (
                <tr key={contract.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{contract.name}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-600">{contract.blueprintName}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <StatusBadge status={contract.status} />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-600">
                      {new Date(contract.createdAt).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex gap-2">
                      <button
                        onClick={() => navigate(`/contracts/${contract.id}`)}
                        className="text-blue-600 hover:text-blue-900"
                      >
                        View
                      </button>
                      <button
                        onClick={() => handleDelete(contract.id, contract.name)}
                        className="text-red-600 hover:text-red-900"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ContractList;
