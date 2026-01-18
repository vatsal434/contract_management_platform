// LocalStorage utilities for persistence
const STORAGE_KEYS = {
  BLUEPRINTS: 'contract_platform_blueprints',
  CONTRACTS: 'contract_platform_contracts',
};

export const storage = {
  // Blueprint storage
  getBlueprints: () => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.BLUEPRINTS);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error reading blueprints from storage:', error);
      return [];
    }
  },

  saveBlueprints: (blueprints) => {
    try {
      localStorage.setItem(STORAGE_KEYS.BLUEPRINTS, JSON.stringify(blueprints));
    } catch (error) {
      console.error('Error saving blueprints to storage:', error);
    }
  },

  // Contract storage
  getContracts: () => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CONTRACTS);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error reading contracts from storage:', error);
      return [];
    }
  },

  saveContracts: (contracts) => {
    try {
      localStorage.setItem(STORAGE_KEYS.CONTRACTS, JSON.stringify(contracts));
    } catch (error) {
      console.error('Error saving contracts to storage:', error);
    }
  },

  // Clear all data (for development/testing)
  clearAll: () => {
    localStorage.removeItem(STORAGE_KEYS.BLUEPRINTS);
    localStorage.removeItem(STORAGE_KEYS.CONTRACTS);
  },
};
