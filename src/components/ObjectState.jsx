import React, { useState } from 'react';

/**
 * STATE WITH OBJECTS
 * 
 * Interview Points:
 * 1. State can hold objects
 * 2. Must spread previous values when updating (...prevState)
 * 3. React doesn't merge objects automatically (unlike class components)
 * 4. Always create new object to trigger re-render
 */

function ObjectState() {
  const [user, setUser] = useState({
    name: 'John Doe',
    age: 25,
    email: 'john@example.com',
    city: 'New York'
  });

  const updateName = () => {
    // CORRECT: Spread previous state, then override specific property
    setUser(prevUser => ({
      ...prevUser,
      name: 'Jane Smith'
    }));
  };

  const updateAge = () => {
    setUser(prevUser => ({
      ...prevUser,
      age: prevUser.age + 1
    }));
  };

  const resetUser = () => {
    setUser({
      name: 'John Doe',
      age: 25,
      email: 'john@example.com',
      city: 'New York'
    });
  };

  return (
    <div className="example-card">
      <h2>5. Object State</h2>
      <p>Managing state with objects - Critical for interviews!</p>
      
      <div className="user-card">
        <h3>User Information</h3>
        <div className="user-info">
          <strong>Name:</strong> {user.name}<br />
          <strong>Age:</strong> {user.age}<br />
          <strong>Email:</strong> {user.email}<br />
          <strong>City:</strong> {user.city}
        </div>
      </div>

      <div className="button-group">
        <button className="primary" onClick={updateName}>
          Change Name
        </button>
        <button className="primary" onClick={updateAge}>
          Increase Age
        </button>
        <button className="danger" onClick={resetUser}>
          Reset
        </button>
      </div>

      <div className="warning-box">
        <strong>⚠️ Common Mistake:</strong><br />
        ❌ setUser({`{ name: 'New Name' }`}) - This loses other properties!<br />
        ✅ setUser({`{ ...prevUser, name: 'New Name' }`}) - Correct way!
      </div>
    </div>
  );
}

export default ObjectState;
