// Field types available in blueprints
export const FIELD_TYPES = {
  TEXT: 'text',
  DATE: 'date',
  SIGNATURE: 'signature',
  CHECKBOX: 'checkbox',
};

// Contract status lifecycle
export const CONTRACT_STATUS = {
  CREATED: 'created',
  APPROVED: 'approved',
  SENT: 'sent',
  SIGNED: 'signed',
  LOCKED: 'locked',
  REVOKED: 'revoked',
};

// Status transitions allowed
export const STATUS_TRANSITIONS = {
  [CONTRACT_STATUS.CREATED]: [CONTRACT_STATUS.APPROVED, CONTRACT_STATUS.REVOKED],
  [CONTRACT_STATUS.APPROVED]: [CONTRACT_STATUS.SENT],
  [CONTRACT_STATUS.SENT]: [CONTRACT_STATUS.SIGNED, CONTRACT_STATUS.REVOKED],
  [CONTRACT_STATUS.SIGNED]: [CONTRACT_STATUS.LOCKED],
  [CONTRACT_STATUS.LOCKED]: [], // No transitions allowed
  [CONTRACT_STATUS.REVOKED]: [], // No transitions allowed
};

// Status labels for display
export const STATUS_LABELS = {
  [CONTRACT_STATUS.CREATED]: 'Created',
  [CONTRACT_STATUS.APPROVED]: 'Approved',
  [CONTRACT_STATUS.SENT]: 'Sent',
  [CONTRACT_STATUS.SIGNED]: 'Signed',
  [CONTRACT_STATUS.LOCKED]: 'Locked',
  [CONTRACT_STATUS.REVOKED]: 'Revoked',
};

// Status colors for UI (with gradients)
export const STATUS_COLORS = {
  [CONTRACT_STATUS.CREATED]: 'bg-gradient-to-r from-blue-400 to-blue-600 text-white shadow-md',
  [CONTRACT_STATUS.APPROVED]: 'bg-gradient-to-r from-purple-400 to-purple-600 text-white shadow-md',
  [CONTRACT_STATUS.SENT]: 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white shadow-md',
  [CONTRACT_STATUS.SIGNED]: 'bg-gradient-to-r from-green-400 to-emerald-600 text-white shadow-md',
  [CONTRACT_STATUS.LOCKED]: 'bg-gradient-to-r from-gray-400 to-gray-600 text-white shadow-md',
  [CONTRACT_STATUS.REVOKED]: 'bg-gradient-to-r from-red-400 to-red-600 text-white shadow-md',
};
