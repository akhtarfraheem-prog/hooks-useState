import React, { useState } from 'react';

/**
 * LAZY INITIALIZATION
 * 
 * Interview Points:
 * 1. Pass function to useState instead of value
 * 2. Function executes ONLY on initial render
 * 3. Useful for expensive computations
 * 4. Improves performance by avoiding unnecessary calculations
 * 5. Function should be pure and take no arguments
 */

// Expensive computation simulation
function expensiveCalculation() {
  console.log('🔄 Expensive calculation running...');
  let result = 0;
  for (let i = 0; i < 1000000; i++) {
    result += i;
  }
  return result;
}

function LazyInitialization() {
  // WITHOUT lazy initialization - runs on EVERY render (BAD)
  // const [count, setCount] = useState(expensiveCalculation());
  
  // WITH lazy initialization - runs ONLY on first render (GOOD)
  const [count, setCount] = useState(() => {
    console.log('✅ Lazy initialization - runs only once!');
    return expensiveCalculation();
  });

  const [renderCount, setRenderCount] = useState(1);

  const forceRender = () => {
    setRenderCount(prev => prev + 1);
  };

  return (
    <div className="example-card">
      <h2>7. Lazy Initialization</h2>
      <p>Performance optimization technique</p>
      
      <div className="info-box">
        <strong>Component rendered:</strong> {renderCount} times<br />
        <strong>Initial count:</strong> {count}
      </div>

      <button className="primary" onClick={forceRender}>
        Force Re-render
      </button>

      <div className="warning-box">
        <strong>Performance Tip:</strong><br />
        ❌ useState(expensive()) - Runs every render<br />
        ✅ useState(() => expensive()) - Runs once<br /><br />
        Check console to see the difference!
      </div>

      <div className="info-box">
        <strong>Use Cases:</strong><br />
        • Reading from localStorage<br />
        • Complex calculations<br />
        • Parsing large JSON<br />
        • Any expensive initial value
      </div>

      <div style={{ background: 'white', padding: '15px', borderRadius: '8px', marginTop: '15px' }}>
        <strong>Code Example:</strong>
        <pre style={{ background: '#f5f5f5', padding: '10px', borderRadius: '5px', fontSize: '0.9rem', overflow: 'auto' }}>
{`// ❌ Runs on every render
const [state, setState] = useState(
  JSON.parse(localStorage.getItem('data'))
);

// ✅ Runs only once
const [state, setState] = useState(() => 
  JSON.parse(localStorage.getItem('data'))
);`}
        </pre>
      </div>
    </div>
  );
}

export default LazyInitialization;
