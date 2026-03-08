import React from 'react';
import BasicCounter from './components/BasicCounter';
import MultipleStates from './components/MultipleStates';
import ObjectState from './components/ObjectState';
import ArrayState from './components/ArrayState';
import PreviousState from './components/PreviousState';
import LazyInitialization from './components/LazyInitialization';
import AsyncState from './components/AsyncState';
import ToggleExample from './components/ToggleExample';

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🎯 React useState Hook - Master Guide</h1>
        <p>Complete examples for interview preparation and concept clarity</p>
      </header>

      <div className="examples-grid">
        <BasicCounter />
        <MultipleStates />
        <ToggleExample />
        <PreviousState />
        <ObjectState />
        <ArrayState />
        <LazyInitialization />
        <AsyncState />
      </div>
    </div>
  );
}

export default App;
