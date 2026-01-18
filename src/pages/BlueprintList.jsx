import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';

const BlueprintList = () => {
  const { blueprints, deleteBlueprint } = useApp();
  const navigate = useNavigate();

  const handleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      deleteBlueprint(id);
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Blueprints</h1>
          <p className="text-gray-600 mt-2">Manage your contract templates</p>
        </div>
        <Link
          to="/blueprints/new"
          className="px-6 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-md hover:shadow-lg transition-all duration-200"
        >
          + Create Blueprint
        </Link>
      </div>

      {blueprints.length === 0 ? (
        <div className="bg-white rounded-xl shadow-lg p-12 text-center border border-gray-100">
          <p className="text-gray-500 text-lg mb-4">No blueprints created yet.</p>
          <Link
            to="/blueprints/new"
            className="inline-block px-6 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 shadow-md hover:shadow-lg transition-all duration-200"
          >
            Create Your First Blueprint
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blueprints.map((blueprint) => (
            <div
              key={blueprint.id}
              className="bg-gradient-to-br from-white to-blue-50 rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-200 border border-blue-100"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {blueprint.name}
              </h3>
              {blueprint.description && (
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {blueprint.description}
                </p>
              )}
              <div className="text-sm text-gray-500 mb-4">
                <p>Fields: {blueprint.fields?.length || 0}</p>
                <p>Created: {new Date(blueprint.createdAt).toLocaleDateString()}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => navigate(`/blueprints/${blueprint.id}/edit`)}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 text-sm shadow-sm hover:shadow-md transition-all duration-200"
                >
                  Edit
                </button>
                <button
                  onClick={() => navigate(`/contracts/new?blueprint=${blueprint.id}`)}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:from-green-700 hover:to-emerald-700 text-sm shadow-sm hover:shadow-md transition-all duration-200"
                >
                  Use Template
                </button>
                <button
                  onClick={() => handleDelete(blueprint.id, blueprint.name)}
                  className="px-4 py-2 bg-gradient-to-r from-red-600 to-rose-600 text-white rounded-lg hover:from-red-700 hover:to-rose-700 text-sm shadow-sm hover:shadow-md transition-all duration-200"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BlueprintList;
