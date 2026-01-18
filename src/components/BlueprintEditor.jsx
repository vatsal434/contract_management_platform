import { useState } from 'react';
import { FIELD_TYPES } from '../types';
import FieldConfig from './FieldConfig';

const BlueprintEditor = ({ blueprint, onSave, onCancel }) => {
  const [name, setName] = useState(blueprint?.name || '');
  const [description, setDescription] = useState(blueprint?.description || '');
  const [fields, setFields] = useState(blueprint?.fields || []);

  const addField = () => {
    const newField = {
      id: `field_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      type: FIELD_TYPES.TEXT,
      label: '',
      x: 50,
      y: 50,
      placeholder: '',
    };
    setFields([...fields, newField]);
  };

  const updateField = (fieldId, updates) => {
    setFields(
      fields.map((field) => (field.id === fieldId ? { ...field, ...updates } : field))
    );
  };

  const deleteField = (fieldId) => {
    setFields(fields.filter((field) => field.id !== fieldId));
  };

  const handleSave = () => {
    if (!name.trim()) {
      alert('Please enter a blueprint name');
      return;
    }

    onSave({
      name: name.trim(),
      description: description.trim(),
      fields: fields,
    });
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          {blueprint ? 'Edit Blueprint' : 'Create New Blueprint'}
        </h2>

        <div className="space-y-6">
          {/* Basic Info */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Blueprint Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Employment Contract Template"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Optional description for this blueprint"
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Fields Section */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Fields</h3>
              <button
                onClick={addField}
                className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-md hover:shadow-lg transition-all duration-200"
              >
                + Add Field
              </button>
            </div>

            {fields.length === 0 ? (
              <div className="text-center py-8 text-gray-500 border-2 border-dashed border-gray-300 rounded-lg">
                No fields added yet. Click "Add Field" to get started.
              </div>
            ) : (
              <div className="space-y-4">
                {fields.map((field, index) => (
                  <div key={field.id}>
                    <div className="text-sm text-gray-600 mb-2">Field {index + 1}</div>
                    <FieldConfig
                      field={field}
                      onUpdate={(updates) => updateField(field.id, updates)}
                      onDelete={() => deleteField(field.id)}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4 border-t">
            <button
              onClick={onCancel}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gradient-to-r hover:from-gray-100 hover:to-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-all duration-200"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-6 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-md hover:shadow-lg transition-all duration-200"
            >
              Save Blueprint
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlueprintEditor;
