import React, { useState } from 'react';

/**
 * ASYNC STATE UPDATES
 * 
 * Interview Points:
 * 1. setState is asynchronous
 * 2. State updates are batched for performance
 * 3. Cannot read updated state immediately after setState
 * 4. Use useEffect to react to state changes
 * 5. In React 18+, automatic batching is extended to all updates
 */

function AsyncState() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState('');

  // Demonstrates async nature
  const demonstrateAsync = () => {
    console.log('Before setState:', count);
    setCount(count + 1);
    console.log('After setState:', count); // Still shows old value!
    setMessage('Check console - state update is async!');
  };

  // Proper way to work with updated state
  const properAsyncHandle = () => {
    setCount(prevCount => {
      const newCount = prevCount + 1;
      console.log('New count will be:', newCount);
      return newCount;
    });
  };

  // Batching demonstration
  const demonstrateBatching = () => {
    console.log('=== Multiple setState calls ===');
    setCount(prev => prev + 1); // These are batched together
    setMessage('Updated!');      // Only causes ONE re-render
    console.log('Only one re-render will occur');
  };

  return (
    <div className="example-card">
      <h2>8. Async State Updates</h2>
      <p>Understanding asynchronous nature of setState</p>
      
      <div className="counter-display">{count}</div>
      
      {message && (
        <div className="info-box">
          {message}
        </div>
      )}

      <div className="button-group">
        <button className="primary" onClick={demonstrateAsync}>
          Show Async Nature
        </button>
        <button className="secondary" onClick={properAsyncHandle}>
          Proper Async Handle
        </button>
        <button className="primary" onClick={demonstrateBatching}>
          Demo Batching
        </button>
        <button className="danger" onClick={() => {
          setCount(0);
          setMessage('');
        }}>
          Reset
        </button>
      </div>

      <div className="warning-box">
        <strong>⚠️ Common Interview Question:</strong><br />
        "Why can't I see updated state immediately after setState?"<br /><br />
        <strong>Answer:</strong> setState is asynchronous. State updates are 
        scheduled and batched for performance. Use the functional form 
        or useEffect to work with updated values.
      </div>

      <div className="info-box">
        <strong>Key Points:</strong><br />
        • State updates are async and batched<br />
        • Don't rely on state value immediately after setState<br />
        • Use functional updates for dependent logic<br />
        • React 18+ batches ALL updates automatically<br />
        • This prevents unnecessary re-renders
      </div>

      <div style={{ background: 'white', padding: '15px', borderRadius: '8px', marginTop: '15px' }}>
        <strong>Interview Code Example:</strong>
        <pre style={{ background: '#f5f5f5', padding: '10px', borderRadius: '5px', fontSize: '0.85rem', overflow: 'auto' }}>
{`// ❌ Wrong - Won't work as expected
const handleClick = () => {
  setCount(count + 1);
  console.log(count); // Old value!
};

// ✅ Correct - Use functional update
const handleClick = () => {
  setCount(prev => {
    console.log('New:', prev + 1);
    return prev + 1;
  });
};`}
        </pre>
      </div>
    </div>
  );
}

export default AsyncState;
