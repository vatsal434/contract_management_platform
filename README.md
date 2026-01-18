# Contract Management Platform

A comprehensive frontend-only Contract Management Platform built with React.js, featuring reusable contract templates (Blueprints), contract creation, and lifecycle management.

## 🎯 Overview

This platform enables users to:
- Create reusable contract templates (Blueprints) with configurable fields
- Generate contracts from blueprints
- Manage contract lifecycle with strict state transitions
- View and filter contracts by status
- All data persisted using browser localStorage

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd contract-management-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in your terminal)

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory. To preview the production build:

```bash
npm run preview
```

## 📁 Project Structure

```
contract-management-platform/
├── public/                 # Static assets
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── BlueprintEditor.jsx    # Blueprint creation/editing form
│   │   ├── ContractForm.jsx       # Contract field rendering and editing
│   │   ├── FieldConfig.jsx        # Individual field configuration UI
│   │   ├── Layout.jsx             # Main app layout with navigation
│   │   ├── StatusBadge.jsx        # Status display badge
│   │   └── StatusManager.jsx      # Status change controls and lifecycle view
│   ├── contexts/          # React Context for state management
│   │   └── AppContext.jsx         # Global app state and operations
│   ├── pages/             # Page components (routes)
│   │   ├── Dashboard.jsx          # Main dashboard with overview
│   │   ├── BlueprintList.jsx      # List of all blueprints
│   │   ├── BlueprintCreate.jsx    # Create/edit blueprint page
│   │   ├── ContractList.jsx       # List of all contracts with filters
│   │   ├── ContractCreate.jsx     # Create contract from blueprint
│   │   └── ContractView.jsx       # View/edit individual contract
│   ├── types/             # Constants and type definitions
│   │   └── index.js               # Field types, statuses, transitions
│   ├── utils/             # Utility functions
│   │   └── storage.js             # localStorage abstraction
│   ├── App.jsx            # Main app component with routing
│   ├── main.jsx           # Application entry point
│   └── index.css          # Global styles (Tailwind directives)
├── package.json
├── tailwind.config.js     # Tailwind CSS configuration
├── vite.config.js         # Vite build configuration
└── README.md
```

## 🏗️ Architecture

### State Management

The application uses **React Context API** for global state management with the following structure:

- **AppContext**: Centralized state for blueprints and contracts
- **localStorage Persistence**: All data automatically synced to browser storage
- **Real-time Updates**: Context updates trigger re-renders across components

#### Key State Operations

```javascript
// Blueprint Operations
- createBlueprint(blueprintData)
- updateBlueprint(id, updates)
- deleteBlueprint(id)

// Contract Operations
- createContractFromBlueprint(blueprintId, contractName)
- updateContract(id, updates)
- updateContractField(contractId, fieldId, value)
- changeContractStatus(contractId, newStatus)
- deleteContract(id)
```

### Data Models

#### Blueprint
```javascript
{
  id: string,
  name: string,
  description: string,
  fields: Array<Field>,
  createdAt: string (ISO date)
}
```

#### Field
```javascript
{
  id: string,
  type: 'text' | 'date' | 'signature' | 'checkbox',
  label: string,
  x: number,          // X position (basic positioning)
  y: number,          // Y position (basic positioning)
  placeholder: string // Optional, for text fields
}
```

#### Contract
```javascript
{
  id: string,
  name: string,
  blueprintId: string,
  blueprintName: string,
  status: 'created' | 'approved' | 'sent' | 'signed' | 'locked' | 'revoked',
  fields: Array<FieldWithValue>,  // Fields with populated values
  createdAt: string (ISO date),
  updatedAt: string (ISO date)
}
```

### Contract Lifecycle

The platform enforces a strict contract lifecycle with the following states and transitions:

```
Created → Approved → Sent → Signed → Locked
  ↓         ↓
Revoked   Revoked
```

#### Status Rules

- **Created**: Initial state. Can transition to `Approved` or `Revoked`
- **Approved**: Can only transition to `Sent`
- **Sent**: Can transition to `Signed` or `Revoked`
- **Signed**: Can only transition to `Locked`
- **Locked**: Terminal state. No further changes allowed
- **Revoked**: Terminal state. No further changes allowed

#### UI Behavior

- Locked contracts cannot be edited
- Revoked contracts cannot proceed in lifecycle
- Status transitions are validated before execution
- UI clearly shows current status and available actions

### Routing

The application uses React Router v6 with the following routes:

- `/` - Dashboard (overview)
- `/blueprints` - List all blueprints
- `/blueprints/new` - Create new blueprint
- `/blueprints/:id/edit` - Edit existing blueprint
- `/contracts` - List all contracts (with optional filter query param)
- `/contracts/new` - Create new contract from blueprint
- `/contracts/:id` - View/edit individual contract

## 🎨 UI/UX Design Decisions

### Design Philosophy

- **Clarity First**: Clear navigation and visual hierarchy
- **Usability Over Polish**: Functional, intuitive interfaces
- **Status Visibility**: Contract status always clearly visible
- **Progressive Disclosure**: Show details when needed

### Key UI Features

1. **Dashboard**: Quick overview with stats and recent contracts
2. **Filter System**: Easy filtering of contracts (All, Active, Pending, Signed)
3. **Status Indicators**: Color-coded badges for quick status recognition
4. **Lifecycle Timeline**: Visual representation of contract progress
5. **Responsive Layout**: Works on desktop and tablet screens

### Color Scheme

- **Blue**: Primary actions and links
- **Green**: Success states and active items
- **Yellow**: Pending/warning states
- **Red**: Destructive actions and revoked status
- **Gray**: Neutral/inactive states
- **Purple**: Approved status

## 🧩 Component Details

### BlueprintEditor

Allows users to create/edit blueprints with:
- Name and description fields
- Dynamic field addition
- Field type selection (Text, Date, Signature, Checkbox)
- Basic positioning (X, Y coordinates)
- Field configuration and deletion

### ContractForm

Renders contract fields based on blueprint:
- Text inputs for text fields
- Date pickers for date fields
- Checkboxes for boolean fields
- Signature buttons for signature fields
- Read-only mode for locked/revoked contracts

### StatusManager

Manages contract status transitions:
- Displays current status with badge
- Shows available next actions
- Visual lifecycle timeline
- Prevents invalid transitions
- Shows warning messages for locked/revoked contracts

## 🔧 Technical Stack

- **React 19** - UI library
- **React Router v6** - Client-side routing
- **Tailwind CSS v3** - Utility-first CSS framework
- **Vite** - Build tool and dev server
- **localStorage** - Client-side persistence (no backend)

## 📊 Storage Implementation

### localStorage Structure

- **Key**: `contract_platform_blueprints`
  - Value: JSON array of blueprints
  
- **Key**: `contract_platform_contracts`
  - Value: JSON array of contracts

### Persistence Behavior

- Data automatically saved on every state change
- Data loaded on application mount
- No manual save/load actions required
- Data persists across browser sessions

## ✅ Feature Checklist

### Core Features (Implemented)

- ✅ Blueprint creation with configurable fields
- ✅ Four field types: Text, Date, Signature, Checkbox
- ✅ Field positioning (X, Y coordinates)
- ✅ Contract creation from blueprint
- ✅ Contract field value editing
- ✅ Strict lifecycle management
- ✅ Status transition validation
- ✅ Contract listing with filters
- ✅ Dashboard with overview statistics
- ✅ localStorage persistence
- ✅ Responsive UI design

### Optional Enhancements (Future)

- ⬜ Drag-and-drop field placement
- ⬜ Enhanced visual timeline
- ⬜ Reusable component library
- ⬜ Unit tests
- ⬜ Contract export (PDF/Print)
- ⬜ Advanced search functionality

## 🚫 Limitations & Assumptions

### Limitations

1. **No Backend**: All data stored in localStorage
   - Data is browser-specific
   - No multi-user or sync capabilities
   - Limited storage capacity (~5-10MB typical)

2. **Basic Positioning**: Field positioning uses X/Y coordinates
   - No visual drag-and-drop placement
   - No visual preview during blueprint creation

3. **Simple Signature**: Signature fields store timestamp only
   - No actual signature drawing/capture
   - No image storage

4. **No Validation**: Limited field validation
   - No required field enforcement
   - No format validation (e.g., email, phone)

5. **No Search**: Basic filtering only
   - No full-text search
   - No advanced filtering options

### Assumptions

- Single-user application
- Desktop-first usage (responsive but not mobile-optimized)
- Contracts are created by selecting from existing blueprints
- Status changes are manual user actions
- Blueprints can be edited, but changes don't affect existing contracts

## 🐛 Known Issues

None currently. Please report issues via GitHub Issues.

## 🤝 Contributing

This is a demonstration project. For improvements:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📝 License

This project is provided as-is for demonstration purposes.

## 👨‍💻 Development Notes

### Adding New Field Types

1. Add type constant to `src/types/index.js` (`FIELD_TYPES`)
2. Update `FieldConfig.jsx` to include new type in dropdown
3. Update `ContractForm.jsx` to render new field type
4. Update `getDefaultValue()` in `AppContext.jsx`

### Extending Status Lifecycle

1. Add new status to `CONTRACT_STATUS` in `src/types/index.js`
2. Update `STATUS_TRANSITIONS` to define allowed transitions
3. Add label to `STATUS_LABELS`
4. Add color to `STATUS_COLORS`

### Testing Locally

1. Start dev server: `npm run dev`
2. Create a blueprint with various field types
3. Create a contract from the blueprint
4. Test status transitions through the lifecycle
5. Verify data persists after page refresh

## 📧 Support

For questions or issues, please open a GitHub Issue.

---

**Built with ❤️ using React.js and Tailwind CSS**
