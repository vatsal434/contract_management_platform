import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';

const ContractCreate = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const preSelectedBlueprint = searchParams.get('blueprint');

  const { blueprints, createContractFromBlueprint } = useApp();
  const [selectedBlueprintId, setSelectedBlueprintId] = useState(preSelectedBlueprint || '');
  const [contractName, setContractName] = useState('');

  const handleCreate = () => {
    if (!selectedBlueprintId) {
      alert('Please select a blueprint');
      return;
    }
    if (!contractName.trim()) {
      alert('Please enter a contract name');
      return;
    }

    try {
      const contract = createContractFromBlueprint(selectedBlueprintId, contractName.trim());
      navigate(`/contracts/${contract.id}`);
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Create New Contract</h2>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Blueprint *
            </label>
            {blueprints.length === 0 ? (
              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-md">
                <p className="text-yellow-800 text-sm">
                  No blueprints available. Please create a blueprint first.
                </p>
                <button
                  onClick={() => navigate('/blueprints/new')}
                  className="mt-2 text-blue-600 hover:text-blue-800 font-medium text-sm"
                >
                  Create Blueprint →
                </button>
              </div>
            ) : (
              <select
                value={selectedBlueprintId}
                onChange={(e) => setSelectedBlueprintId(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">-- Select a Blueprint --</option>
                {blueprints.map((bp) => (
                  <option key={bp.id} value={bp.id}>
                    {bp.name} ({bp.fields?.length || 0} fields)
                  </option>
                ))}
              </select>
            )}
          </div>

          {selectedBlueprintId && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Contract Name *
              </label>
              <input
                type="text"
                value={contractName}
                onChange={(e) => setContractName(e.target.value)}
                placeholder="e.g., Employment Contract - John Doe"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}

          <div className="flex justify-end gap-3 pt-4 border-t">
            <button
              onClick={() => navigate('/contracts')}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gradient-to-r hover:from-gray-100 hover:to-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-all duration-200"
            >
              Cancel
            </button>
            <button
              onClick={handleCreate}
              disabled={!selectedBlueprintId || !contractName.trim()}
              className="px-6 py-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:from-green-700 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-green-500 shadow-md hover:shadow-lg transition-all duration-200 disabled:bg-gray-300 disabled:cursor-not-allowed disabled:hover:shadow-none"
            >
              Create Contract
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContractCreate;
