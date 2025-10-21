# Systems Modeling Application

## Overview

This is a systems modeling application built on tldraw that transforms the original workflow template into a stock-and-flow simulation system. Users can create visual system dynamics models using StoreNodes (to hold stock) and GeneratorNodes (to produce stock), connected by flows with configurable rules.

## Key Concepts

### Nodes

- **NodeShapeUtil** (`src/nodes/NodeShapeUtil.tsx`): Custom tldraw shape representing system nodes
- **Systems Modeling Node Types** (`src/nodes/types/`): Core system components:
  - `StoreNode`: Holds stock levels with configurable capacity and multiple stock types
  - `GeneratorNode`: Produces stock at configurable rates with enable/disable controls
- **Legacy Mathematical Nodes**: Still available for complex calculations:
  - `AddNode`, `SubtractNode`, `MultiplyNode`, `DivideNode`: Mathematical operations
  - `SliderNode`: Input node with slider control
  - `ConditionalNode`: Conditional logic node
- **Node Ports** (`src/nodes/nodePorts.tsx`): Helper functions for managing input/output ports on nodes

### Connections (Flows)

- **ConnectionShapeUtil** (`src/connection/ConnectionShapeUtil.tsx`): Custom shape representing stock flows between nodes
- **ConnectionBindingUtil** (`src/connection/ConnectionBindingUtil.tsx`): Manages flow relationships between system nodes
- **Flow Management**: Connections represent stock flows with configurable flow rules (e.g., "stock × 1.05" for growth)
- **Connection Management**: Utilities for inserting nodes within flows and maintaining visual hierarchy

### Ports

- **Port System** (`src/ports/Port.tsx`): Defines input/output connection points on nodes
- **PointingPort** (`src/ports/PointingPort.tsx`): Custom interaction state for port-specific behaviors

### Stock and Flow System

- **Stock Types** (`src/nodes/types/shared.tsx`): Type definitions for stock, stock levels, and flow rules
- **Real-time Updates**: Store nodes show current stock levels and capacity indicators
- **Future Simulation Engine**: Foundation laid for tick-based simulation with flow rules
- **ExecutionGraph** (`src/execution/ExecutionGraph.tsx`): Legacy execution system (to be evolved for simulation)

## Key Features

## Interactions

We want to use normal web behaviours for our interactions. That means default to single-clicks for interactions. Drag and drops are fine as that is part of the basic canvas.

### Interactive Behaviors

- **Systems Modeling**: Create StoreNodes and GeneratorNodes from the primary toolbar
- **Stock Management**: Configure stock types, generation rates, and storage capacity
- **Flow Creation**: Click output ports to create new connected nodes or drag to create flows
- **Node Configuration**: Edit labels, rates, capacity limits, and enable/disable states
- **Legacy Features**: Insert nodes by clicking connection midpoints, reconnect or disconnect flows
- **Visual Indicators**: Capacity bars, stock level displays, and generation rate controls

### Custom UI Components

- **WorkflowToolbar** (`src/components/WorkflowToolbar.tsx`): Vertical toolbar with systems modeling tools (StoreNode, GeneratorNode) as primary options
- **Custom Icons**: `StoreIcon` and `GeneratorIcon` for visual identification
- **Node Components**: Rich interactive interfaces for stock management and generation control
- **OnCanvasComponentPicker** (`src/components/OnCanvasComponentPicker.tsx`): Node selection interface
- **WorkflowRegions** (`src/components/WorkflowRegions.tsx`): Visual grouping for future simulation controls

## Architecture Patterns

### Extending tldraw

- **Custom Shapes**: `NodeShapeUtil` and `ConnectionShapeUtil` extend tldraw's shape system
- **Custom Bindings**: `ConnectionBindingUtil` manages node-to-node relationships
- **Tool Extensions**: `PointingPort` extends the select tool with port-specific interactions
- **UI Customization**: Complete replacement of toolbar and addition of canvas overlays

### State Management

- Uses tldraw's reactive state system for shape data
- Node values flow through connections using port system
- Execution state managed separately for workflow running

### Event Handling

- **Port Interactions**: Custom pointer events for creating connections and nodes
- **Connection Management**: Automatic connection rerouting and cleanup
- **Z-Order Management**: Connections automatically stay below nodes

## Architecture Guidelines

### ALWAYS Use tldraw APIs

**Critical Rule**: When building features for this tldraw-based application, ALWAYS prefer using tldraw's existing APIs over custom implementations.

#### Dialog and Modal Patterns

- **✅ DO**: Use Radix Dialog with `Dialog.Root` and `Dialog.Content` following tldraw's pattern
- **✅ DO**: Position dialogs using screen coordinates via `editor.pageToScreen()`
- **✅ DO**: Use `EditorAtom` for dialog state management
- **✅ DO**: Add dialogs to `InFrontOfTheCanvas` in App component
- **❌ DON'T**: Use `foreignObject` for complex UI elements that should be modal

#### UI Component Patterns

- **✅ DO**: Follow established patterns from `OnCanvasComponentPicker`
- **✅ DO**: Use `TldrawUiButton`, `TldrawUiButtonLabel`, and other tldraw UI components
- **✅ DO**: Implement `usePassThroughWheelEvents` for proper canvas interaction
- **✅ DO**: Use `VisuallyHidden.Root` for accessibility in dialogs

#### State Management

- **✅ DO**: Use `EditorAtom` for cross-component state that needs reactivity
- **✅ DO**: Use `useValue` and `useQuickReactor` for reactive data
- **✅ DO**: Leverage tldraw's reactive state system over external state libraries

### Click-Based Interactions

Following the principle "use normal web behaviors for interactions":

- **✅ DO**: Default to single-clicks for all interactions
- **✅ DO**: Use hover to reveal interaction affordances (like + buttons)
- **✅ DO**: Require explicit clicks to trigger actions (not hover-to-activate)
- **✅ DO**: Provide visual feedback for clickable elements

### Test-Driven Development (TDD)

**Critical Rule**: ALWAYS follow the TDD loop for all feature development. Tests must be written, updated, and passing before any feature is considered complete.

#### TDD Workflow

1. **🔴 Red**: Write failing tests first
   - Write unit tests for new functionality before implementation
   - Write/update E2E tests for user-facing features
   - Ensure tests fail initially (proving they test the right thing)

2. **🟢 Green**: Make tests pass
   - Implement minimal code to make tests pass
   - Focus on functionality over optimization initially

3. **🔵 Refactor**: Improve code quality
   - Clean up implementation while keeping tests green
   - Apply architectural patterns and best practices

#### Testing Requirements

- **✅ DO**: Write unit tests for all node types in `src/nodes/types/__tests__/`
- **✅ DO**: Write E2E tests for user interactions using Playwright in `tests/e2e/`
- **✅ DO**: Run `npm run test` and `npm run test:e2e` before considering features complete
- **✅ DO**: Update existing tests when modifying behavior
- **✅ DO**: Ensure TypeScript compilation passes with `npm run typecheck`
- **✅ DO**: Run linting with `npm run lint` to maintain code quality

#### Test Organization

- **Unit Tests**: Focus on individual node logic, port behavior, and state management
- **E2E Tests**: Test complete user workflows like creating nodes, connecting flows, and editing rules
- **Integration Tests**: Test component interactions and data flow between systems

**No feature is complete until all tests are written, updated, and passing.**

## Development Patterns

### Creating New Node Types

1. Extend base node interface in `src/nodes/types/shared.tsx` (includes stock/flow type definitions)
2. Implement node component with ports configuration and systems-specific UI
3. Add to `nodeTypes` registry in `src/nodes/nodeTypes.tsx`
4. Update toolbar in `src/components/WorkflowToolbar.tsx`
5. Create custom icon in `src/components/icons/`
6. Add CSS styling in `src/index.css`

### Custom Interactions

- Extend `PointingPort` state node for new port behaviors
- Use tldraw's event system for custom shape interactions
- Leverage binding system for automatic relationship management

## File Structure

```
src/
├── App.tsx                 # Main app with tldraw customizations
├── main.tsx               # React entry point
├── nodes/                 # Node system
│   ├── NodeShapeUtil.tsx  # Core node shape implementation
│   ├── nodePorts.tsx      # Port management utilities
│   ├── nodeTypes.tsx      # Node type registry
│   └── types/             # Individual node implementations
│       ├── StoreNode.tsx       # Stock storage nodes
│       ├── GeneratorNode.tsx   # Stock generation nodes
│       ├── shared.tsx          # Stock/flow type definitions
│       └── __tests__/          # Unit tests
├── connection/            # Connection (flow) system
│   ├── ConnectionShapeUtil.tsx     # Flow visualization
│   ├── ConnectionBindingUtil.tsx   # Flow relationships
│   └── [other connection utils]
├── ports/                 # Port interaction system
├── execution/             # Legacy execution (future simulation engine)
├── components/            # UI components
│   ├── WorkflowToolbar.tsx          # Systems modeling toolbar
│   ├── OnCanvasComponentPicker.tsx  # Node selection interface
│   ├── FlowRuleEditor.tsx           # Dialog-based flow rule configuration
│   ├── WorkflowRegions.tsx          # Visual grouping
│   └── icons/                       # Custom node icons
│       ├── StoreIcon.tsx
│       └── GeneratorIcon.tsx
├── test/                  # Test configuration
└── [config files]        # ESLint, Vitest, TypeScript configs
```

## Usage

### Development

Run with `npm run dev` to start development server. The application showcases:

- **Systems Modeling**: Create StoreNodes and GeneratorNodes for stock-and-flow modeling
- **Visual Configuration**: Configure stock types, generation rates, and capacity limits
- **Flow Creation**: Connect nodes to represent stock flows
- **Real-time Visualization**: See stock levels and capacity indicators update in real-time

### Development Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run test` - Run unit tests
- `npm run test:ui` - Run tests with UI
- `npm run lint` - Check code quality
- `npm run typecheck` - TypeScript validation

### Future Roadmap

Phase 1: ✅ **Basic Nodes** - StoreNode and GeneratorNode with visual interfaces
Phase 2: ✅ **Flow Rules** - Configurable rules on connections with dialog-based editor
Phase 3: 🚧 **Simulation Engine** - Tick-based execution with flow rule application
Phase 4: 🚧 **Monitoring** - Historical data, graphs, and export capabilities

This application serves as a foundation for building system dynamics models, stock-and-flow simulations, and complex systems analysis tools.
