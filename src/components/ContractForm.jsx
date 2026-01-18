import { FIELD_TYPES } from '../types';

const ContractForm = ({ contract, onFieldChange, readonly = false }) => {
  const renderField = (field) => {
    const value = field.value !== undefined ? field.value : '';

    switch (field.type) {
      case FIELD_TYPES.TEXT:
        return (
          <input
            type="text"
            value={value}
            onChange={(e) => !readonly && onFieldChange(field.id, e.target.value)}
            placeholder={field.placeholder || ''}
            readOnly={readonly}
            className={`w-full px-3 py-2 border rounded-md ${
              readonly
                ? 'bg-gray-100 cursor-not-allowed'
                : 'border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500'
            }`}
          />
        );

      case FIELD_TYPES.DATE:
        return (
          <input
            type="date"
            value={value}
            onChange={(e) => !readonly && onFieldChange(field.id, e.target.value)}
            readOnly={readonly}
            className={`w-full px-3 py-2 border rounded-md ${
              readonly
                ? 'bg-gray-100 cursor-not-allowed'
                : 'border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500'
            }`}
          />
        );

      case FIELD_TYPES.CHECKBOX:
        return (
          <input
            type="checkbox"
            checked={value === true || value === 'true'}
            onChange={(e) => !readonly && onFieldChange(field.id, e.target.checked)}
            disabled={readonly}
            className={`w-5 h-5 ${
              readonly ? 'cursor-not-allowed' : 'cursor-pointer'
            }`}
          />
        );

      case FIELD_TYPES.SIGNATURE:
        return (
          <div className="border-2 border-dashed border-gray-300 rounded-md p-4 min-h-24 bg-gray-50">
            {readonly && value ? (
              <div className="text-gray-700 font-semibold">✓ Signed</div>
            ) : (
              <button
                type="button"
                onClick={() => !readonly && onFieldChange(field.id, new Date().toISOString())}
                disabled={readonly}
                className={`w-full py-2 px-4 rounded-lg transition-all duration-200 ${
                  readonly
                    ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                    : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 shadow-md hover:shadow-lg'
                }`}
              >
                {value ? 'Re-sign' : 'Sign Here'}
              </button>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">{contract.name}</h2>
        <p className="text-sm text-gray-600 mt-1">
          Blueprint: {contract.blueprintName}
        </p>
      </div>

      <div className="space-y-6">
        {contract.fields && contract.fields.length > 0 ? (
          contract.fields.map((field) => (
            <div
              key={field.id}
              className="border-b border-gray-200 pb-4 last:border-b-0"
            >
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {field.label || 'Unlabeled Field'}
                {field.type === FIELD_TYPES.SIGNATURE && (
                  <span className="ml-2 text-xs text-gray-500">(Signature)</span>
                )}
              </label>
              {renderField(field)}
            </div>
          ))
        ) : (
          <div className="text-center py-8 text-gray-500">
            No fields in this contract.
          </div>
        )}
      </div>
    </div>
  );
};

export default ContractForm;
