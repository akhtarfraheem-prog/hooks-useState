import React, { useState } from 'react';

/**
 * STATE WITH ARRAYS
 * 
 * Interview Points:
 * 1. Must create new array to trigger re-render
 * 2. Use spread operator, map, filter for immutable updates
 * 3. Never use push, pop, splice - these mutate original array
 * 4. Common operations: add, remove, update items
 */

function ArrayState() {
  const [items, setItems] = useState(['React', 'JavaScript', 'CSS']);
  const [inputValue, setInputValue] = useState('');

  // Add item to array
  const addItem = () => {
    if (inputValue.trim()) {
      setItems(prevItems => [...prevItems, inputValue]);
      setInputValue('');
    }
  };

  // Remove item by index
  const removeItem = (indexToRemove) => {
    setItems(prevItems => prevItems.filter((_, index) => index !== indexToRemove));
  };

  // Clear all items
  const clearAll = () => {
    setItems([]);
  };

  // Add at beginning
  const addAtStart = () => {
    if (inputValue.trim()) {
      setItems(prevItems => [inputValue, ...prevItems]);
      setInputValue('');
    }
  };

  return (
    <div className="example-card">
      <h2>6. Array State</h2>
      <p>Managing arrays - Essential for CRUD operations</p>
      
      <input
        type="text"
        placeholder="Enter item name"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyPress={(e) => e.key === 'Enter' && addItem()}
      />

      <div className="button-group">
        <button className="primary" onClick={addItem}>
          Add at End
        </button>
        <button className="secondary" onClick={addAtStart}>
          Add at Start
        </button>
        <button className="danger" onClick={clearAll}>
          Clear All
        </button>
      </div>

      <div style={{ marginTop: '20px' }}>
        <strong>Items ({items.length}):</strong>
        {items.length === 0 ? (
          <p style={{ color: '#999', fontStyle: 'italic' }}>No items yet</p>
        ) : (
          items.map((item, index) => (
            <div key={index} className="list-item">
              <span>
                <span className="badge">{index + 1}</span>
                {item}
              </span>
              <button 
                className="danger" 
                onClick={() => removeItem(index)}
              >
                Remove
              </button>
            </div>
          ))
        )}
      </div>

      <div className="warning-box">
        <strong>Interview Key Points:</strong><br />
        ✅ Add: [...prevArray, newItem]<br />
        ✅ Remove: array.filter((_, i) => i !== index)<br />
        ✅ Update: array.map((item, i) => i === index ? newItem : item)<br />
        ❌ Never: array.push() or array.splice() - these mutate!
      </div>
    </div>
  );
}

export default ArrayState;
