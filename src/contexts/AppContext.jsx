import { createContext, useContext, useState, useEffect } from 'react';
import { storage } from '../utils/storage';
import { CONTRACT_STATUS, STATUS_TRANSITIONS } from '../types';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [blueprints, setBlueprints] = useState([]);
  const [contracts, setContracts] = useState([]);

  // Load data from localStorage on mount
  useEffect(() => {
    setBlueprints(storage.getBlueprints());
    setContracts(storage.getContracts());
  }, []);

  // Save blueprints whenever they change
  useEffect(() => {
    storage.saveBlueprints(blueprints);
  }, [blueprints]);

  // Save contracts whenever they change
  useEffect(() => {
    storage.saveContracts(contracts);
  }, [contracts]);

  // Blueprint operations
  const createBlueprint = (blueprintData) => {
    const newBlueprint = {
      id: `bp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      name: blueprintData.name,
      description: blueprintData.description || '',
      fields: blueprintData.fields || [],
      createdAt: new Date().toISOString(),
    };
    setBlueprints((prev) => [...prev, newBlueprint]);
    return newBlueprint;
  };

  const updateBlueprint = (id, updates) => {
    setBlueprints((prev) =>
      prev.map((bp) => (bp.id === id ? { ...bp, ...updates } : bp))
    );
  };

  const deleteBlueprint = (id) => {
    setBlueprints((prev) => prev.filter((bp) => bp.id !== id));
  };

  // Contract operations
  const createContractFromBlueprint = (blueprintId, contractName) => {
    const blueprint = blueprints.find((bp) => bp.id === blueprintId);
    if (!blueprint) {
      throw new Error('Blueprint not found');
    }

    const newContract = {
      id: `contract_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      name: contractName,
      blueprintId: blueprint.id,
      blueprintName: blueprint.name,
      status: CONTRACT_STATUS.CREATED,
      fields: blueprint.fields.map((field) => ({
        ...field,
        value: getDefaultValue(field.type),
      })),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setContracts((prev) => [...prev, newContract]);
    return newContract;
  };

  const updateContract = (id, updates) => {
    setContracts((prev) =>
      prev.map((contract) =>
        contract.id === id
          ? { ...contract, ...updates, updatedAt: new Date().toISOString() }
          : contract
      )
    );
  };

  const updateContractField = (contractId, fieldId, value) => {
    setContracts((prev) =>
      prev.map((contract) => {
        if (contract.id !== contractId) return contract;
        return {
          ...contract,
          fields: contract.fields.map((field) =>
            field.id === fieldId ? { ...field, value } : field
          ),
          updatedAt: new Date().toISOString(),
        };
      })
    );
  };

  const changeContractStatus = (contractId, newStatus) => {
    const contract = contracts.find((c) => c.id === contractId);
    if (!contract) return;

    // Validate status transition
    const allowedTransitions = getStatusTransitions(contract.status);
    if (!allowedTransitions.includes(newStatus)) {
      throw new Error(`Cannot transition from ${contract.status} to ${newStatus}`);
    }

    updateContract(contractId, { status: newStatus });
  };

  const deleteContract = (id) => {
    setContracts((prev) => prev.filter((contract) => contract.id !== id));
  };

  const getContract = (id) => {
    return contracts.find((c) => c.id === id);
  };

  const getBlueprint = (id) => {
    return blueprints.find((bp) => bp.id === id);
  };

  const value = {
    blueprints,
    contracts,
    createBlueprint,
    updateBlueprint,
    deleteBlueprint,
    createContractFromBlueprint,
    updateContract,
    updateContractField,
    changeContractStatus,
    deleteContract,
    getContract,
    getBlueprint,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

// Helper functions
function getDefaultValue(type) {
  switch (type) {
    case 'text':
      return '';
    case 'date':
      return '';
    case 'signature':
      return '';
    case 'checkbox':
      return false;
    default:
      return '';
  }
}

function getStatusTransitions(currentStatus) {
  return STATUS_TRANSITIONS[currentStatus] || [];
}
