import React, { useState } from 'react';

/**
 * MULTIPLE STATE VARIABLES
 * 
 * Interview Points:
 * 1. Can use multiple useState hooks in one component
 * 2. Each state is independent
 * 3. Order matters - hooks must be called in same order every render
 * 4. Better to separate related but independent states
 */

function MultipleStates() {
  const [name, setName] = useState('');
  const [age, setAge] = useState(0);
  const [email, setEmail] = useState('');

  return (
    <div className="example-card">
      <h2>2. Multiple States</h2>
      <p>Managing multiple independent state variables</p>
      
      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      
      <input
        type="number"
        placeholder="Enter your age"
        value={age}
        onChange={(e) => setAge(Number(e.target.value))}
      />
      
      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <div className="info-box">
        <strong>Current Values:</strong><br />
        Name: {name || 'Not set'}<br />
        Age: {age || 'Not set'}<br />
        Email: {email || 'Not set'}
      </div>

      <div className="warning-box">
        <strong>Interview Tip:</strong> Each useState is independent. Updating one doesn't affect others.
      </div>
    </div>
  );
}

export default MultipleStates;
