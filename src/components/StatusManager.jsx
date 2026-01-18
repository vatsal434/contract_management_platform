import { useApp } from '../contexts/AppContext';
import { STATUS_TRANSITIONS, STATUS_LABELS, CONTRACT_STATUS } from '../types';
import StatusBadge from './StatusBadge';

const StatusManager = ({ contract, onStatusChange }) => {
  const { changeContractStatus } = useApp();
  const allowedTransitions = STATUS_TRANSITIONS[contract.status] || [];

  const handleStatusChange = (newStatus) => {
    try {
      changeContractStatus(contract.id, newStatus);
      if (onStatusChange) onStatusChange(newStatus);
    } catch (error) {
      alert(error.message);
    }
  };

  const isLocked = contract.status === CONTRACT_STATUS.LOCKED;
  const isRevoked = contract.status === CONTRACT_STATUS.REVOKED;

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Contract Status</h3>
      
      <div className="mb-4">
        <StatusBadge status={contract.status} />
      </div>

      {(isLocked || isRevoked) && (
        <div className={`mb-4 p-3 rounded-md ${
          isLocked ? 'bg-yellow-50 border border-yellow-200' : 'bg-red-50 border border-red-200'
        }`}>
          <p className={`text-sm ${
            isLocked ? 'text-yellow-800' : 'text-red-800'
          }`}>
            {isLocked
              ? 'This contract is locked and cannot be modified or have its status changed.'
              : 'This contract has been revoked and cannot proceed further.'}
          </p>
        </div>
      )}

      {allowedTransitions.length > 0 && (
        <div>
          <p className="text-sm font-medium text-gray-700 mb-2">Available Actions:</p>
          <div className="flex flex-wrap gap-2">
            {allowedTransitions.map((status) => (
              <button
                key={status}
                onClick={() => handleStatusChange(status)}
                className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm shadow-sm hover:shadow-md transition-all duration-200"
              >
                Change to {STATUS_LABELS[status]}
              </button>
            ))}
          </div>
        </div>
      )}

      {allowedTransitions.length === 0 && !isLocked && !isRevoked && (
        <p className="text-sm text-gray-500">No status changes available.</p>
      )}

      {/* Status Timeline */}
      <div className="mt-6 pt-6 border-t">
        <p className="text-sm font-medium text-gray-700 mb-3">Lifecycle:</p>
        <div className="flex items-center space-x-2 text-xs">
          <StatusIndicator
            status={CONTRACT_STATUS.CREATED}
            isActive={contract.status === CONTRACT_STATUS.CREATED}
            isCompleted={[
              CONTRACT_STATUS.APPROVED,
              CONTRACT_STATUS.SENT,
              CONTRACT_STATUS.SIGNED,
              CONTRACT_STATUS.LOCKED,
            ].includes(contract.status)}
          />
          <Arrow />
          <StatusIndicator
            status={CONTRACT_STATUS.APPROVED}
            isActive={contract.status === CONTRACT_STATUS.APPROVED}
            isCompleted={[
              CONTRACT_STATUS.SENT,
              CONTRACT_STATUS.SIGNED,
              CONTRACT_STATUS.LOCKED,
            ].includes(contract.status)}
          />
          <Arrow />
          <StatusIndicator
            status={CONTRACT_STATUS.SENT}
            isActive={contract.status === CONTRACT_STATUS.SENT}
            isCompleted={[
              CONTRACT_STATUS.SIGNED,
              CONTRACT_STATUS.LOCKED,
            ].includes(contract.status)}
          />
          <Arrow />
          <StatusIndicator
            status={CONTRACT_STATUS.SIGNED}
            isActive={contract.status === CONTRACT_STATUS.SIGNED}
            isCompleted={contract.status === CONTRACT_STATUS.LOCKED}
          />
          <Arrow />
          <StatusIndicator
            status={CONTRACT_STATUS.LOCKED}
            isActive={contract.status === CONTRACT_STATUS.LOCKED}
            isCompleted={contract.status === CONTRACT_STATUS.LOCKED}
          />
        </div>
      </div>
    </div>
  );
};

const StatusIndicator = ({ status, isActive, isCompleted }) => {
  const getColor = () => {
    if (isCompleted) return 'bg-gradient-to-br from-green-400 to-emerald-600 shadow-md';
    if (isActive) return 'bg-gradient-to-br from-blue-400 to-indigo-600 shadow-md';
    return 'bg-gray-300';
  };

  return (
    <div className="flex flex-col items-center">
      <div className={`w-4 h-4 rounded-full ${getColor()}`}></div>
      <span className="mt-1 text-gray-600 text-xs">{STATUS_LABELS[status]}</span>
    </div>
  );
};

const Arrow = () => <span className="text-gray-400">→</span>;

export default StatusManager;
