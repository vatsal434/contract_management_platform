import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import BlueprintEditor from '../components/BlueprintEditor';

const BlueprintCreate = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { createBlueprint, updateBlueprint, getBlueprint } = useApp();

  const blueprint = id ? getBlueprint(id) : null;

  const handleSave = (blueprintData) => {
    if (blueprint) {
      updateBlueprint(blueprint.id, blueprintData);
    } else {
      createBlueprint(blueprintData);
    }
    navigate('/blueprints');
  };

  const handleCancel = () => {
    navigate('/blueprints');
  };

  return (
    <BlueprintEditor blueprint={blueprint} onSave={handleSave} onCancel={handleCancel} />
  );
};

export default BlueprintCreate;
