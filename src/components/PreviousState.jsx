import React, { useState } from 'react';

/**
 * USING PREVIOUS STATE
 * 
 * Interview Points:
 * 1. Pass function to setState instead of direct value
 * 2. Function receives previous state as argument
 * 3. CRITICAL: Use this when new state depends on previous state
 * 4. Prevents issues with stale closures and batched updates
 * 5. Essential for async scenarios
 */

function PreviousState() {
  const [count, setCount] = useState(0);

  // WRONG WAY - Can cause bugs with multiple rapid updates
  const incrementWrong = () => {
    setCount(count + 1); // Uses current snapshot, not guaranteed latest
  };

  // CORRECT WAY - Always uses latest state
  const incrementCorrect = () => {
    setCount(prevCount => prevCount + 1);
  };

  // Demonstrate the difference with multiple updates
  const multipleIncrements = () => {
    // This will only increment by 1!
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  };

  const multipleIncrementsCorrect = () => {
    // This will increment by 3!
    setCount(prev => prev + 1);
    setCount(prev => prev + 1);
    setCount(prev => prev + 1);
  };

  return (
    <div className="example-card">
      <h2>4. Previous State Pattern</h2>
      <p>Most important useState concept for interviews!</p>
      
      <div className="counter-display">{count}</div>
      
      <div className="button-group">
        <button className="primary" onClick={incrementCorrect}>
          +1 (Correct)
        </button>
        <button className="secondary" onClick={incrementWrong}>
          +1 (Wrong)
        </button>
        <button className="danger" onClick={() => setCount(0)}>
          Reset
        </button>
      </div>

      <div className="button-group">
        <button className="primary" onClick={multipleIncrementsCorrect}>
          +3 (Correct Way)
        </button>
        <button className="secondary" onClick={multipleIncrements}>
          +3 (Wrong - Only +1)
        </button>
      </div>

      <div className="warning-box">
        <strong>🔥 INTERVIEW CRITICAL:</strong><br />
        ❌ setCount(count + 1) - Uses stale value<br />
        ✅ setCount(prev => prev + 1) - Always uses latest<br /><br />
        <strong>Why?</strong> React batches state updates. Without the function form, 
        multiple updates in same render use same initial value.
      </div>

      <div className="info-box">
        <strong>When to use function form:</strong><br />
        • New state depends on previous state<br />
        • Multiple rapid updates<br />
        • Inside async operations<br />
        • Inside event handlers with closure issues
      </div>
    </div>
  );
}

export default PreviousState;
