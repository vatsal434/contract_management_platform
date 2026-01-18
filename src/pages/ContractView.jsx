import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import ContractForm from '../components/ContractForm';
import StatusManager from '../components/StatusManager';
import { CONTRACT_STATUS } from '../types';

const ContractView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getContract, updateContractField } = useApp();

  const contract = getContract(id);

  if (!contract) {
    return (
      <div className="max-w-7xl mx-auto p-6">
        <div className="bg-white rounded-lg shadow-lg p-12 text-center">
          <p className="text-gray-500 text-lg mb-4">Contract not found.</p>
          <button
            onClick={() => navigate('/contracts')}
            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Back to Contracts
          </button>
        </div>
      </div>
    );
  }

  const isLocked = contract.status === CONTRACT_STATUS.LOCKED;
  const isRevoked = contract.status === CONTRACT_STATUS.REVOKED;
  const isReadonly = isLocked || isRevoked;

  const handleFieldChange = (fieldId, value) => {
    if (!isReadonly) {
      updateContractField(contract.id, fieldId, value);
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-6">
        <button
          onClick={() => navigate('/contracts')}
          className="text-blue-600 hover:text-blue-800 mb-4"
        >
          ← Back to Contracts
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Contract Form - Takes 2/3 of the space */}
        <div className="lg:col-span-2">
          <ContractForm
            contract={contract}
            onFieldChange={handleFieldChange}
            readonly={isReadonly}
          />
        </div>

        {/* Status Manager - Takes 1/3 of the space */}
        <div>
          <StatusManager
            contract={contract}
            onStatusChange={() => {
              // Contract will re-render automatically through context
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default ContractView;
