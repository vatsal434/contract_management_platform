import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './contexts/AppContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import BlueprintList from './pages/BlueprintList';
import BlueprintCreate from './pages/BlueprintCreate';
import ContractList from './pages/ContractList';
import ContractCreate from './pages/ContractCreate';
import ContractView from './pages/ContractView';

function App() {
  return (
    <AppProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/blueprints" element={<BlueprintList />} />
            <Route path="/blueprints/new" element={<BlueprintCreate />} />
            <Route path="/blueprints/:id/edit" element={<BlueprintCreate />} />
            <Route path="/contracts" element={<ContractList />} />
            <Route path="/contracts/new" element={<ContractCreate />} />
            <Route path="/contracts/:id" element={<ContractView />} />
          </Routes>
        </Layout>
      </Router>
    </AppProvider>
  );
}

export default App;
