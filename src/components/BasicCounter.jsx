import React, { useState } from 'react';

/**
 * BASIC COUNTER - Foundation of useState
 * 
 * Interview Points:
 * 1. useState returns array with 2 elements: [currentState, setterFunction]
 * 2. Initial state is passed as argument
 * 3. Setter function triggers re-render
 * 4. State is preserved between re-renders
 */

function BasicCounter() {
  // Syntax: const [state, setState] = useState(initialValue)
  const [count, setCount] = useState(0);

  return (
    <div className="example-card">
      <h2>1. Basic Counter</h2>
      <p>Foundation of useState - Simple state management</p>
      
      <div className="counter-display">{count}</div>
      
      <div className="button-group">
        <button className="primary" onClick={() => setCount(count + 1)}>
          Increment
        </button>
        <button className="secondary" onClick={() => setCount(count - 1)}>
          Decrement
        </button>
        <button className="danger" onClick={() => setCount(0)}>
          Reset
        </button>
      </div>

      <div className="info-box">
        <strong>Key Concept:</strong> Each click calls setCount(), which updates state and triggers re-render
      </div>
    </div>
  );
}

export default BasicCounter;
