import React, { useState } from 'react';

/**
 * TOGGLE PATTERN
 * 
 * Interview Points:
 * 1. Boolean states are common in React
 * 2. Toggle pattern with functional update is clean
 * 3. Useful for modals, dropdowns, show/hide
 * 4. Demonstrates previous state usage
 */

function ToggleExample() {
  const [isVisible, setIsVisible] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isEnabled, setIsEnabled] = useState(true);

  // Toggle pattern - very common in interviews
  const toggleVisibility = () => {
    setIsVisible(prev => !prev);
  };

  const toggleDarkMode = () => {
    setIsDarkMode(prev => !prev);
  };

  const toggleEnabled = () => {
    setIsEnabled(prev => !prev);
  };

  return (
    <div className="example-card" style={{
      background: isDarkMode ? '#2c3e50' : '#f8f9fa',
      color: isDarkMode ? '#ecf0f1' : '#333'
    }}>
      <h2 style={{ color: isDarkMode ? '#3498db' : '#667eea' }}>
        3. Toggle Pattern
      </h2>
      <p style={{ color: isDarkMode ? '#bdc3c7' : '#666' }}>
        Boolean state management - Very common in interviews
      </p>
      
      <div className="button-group">
        <button className="primary" onClick={toggleVisibility}>
          {isVisible ? '👁️ Hide' : '👁️ Show'} Content
        </button>
        <button className="secondary" onClick={toggleDarkMode}>
          {isDarkMode ? '☀️ Light' : '🌙 Dark'} Mode
        </button>
        <button 
          className={isEnabled ? 'primary' : 'danger'} 
          onClick={toggleEnabled}
        >
          {isEnabled ? '✅ Enabled' : '❌ Disabled'}
        </button>
      </div>

      {isVisible && (
        <div className="toggle-content">
          <h3>🎉 Content is now visible!</h3>
          <p>This demonstrates conditional rendering with state.</p>
          <p>Status: {isEnabled ? 'System is enabled' : 'System is disabled'}</p>
        </div>
      )}

      <div className="info-box" style={{
        background: isDarkMode ? '#34495e' : '#e7f3ff',
        borderLeftColor: isDarkMode ? '#3498db' : '#2196F3'
      }}>
        <strong style={{ color: isDarkMode ? '#3498db' : '#1976D2' }}>
          Toggle Pattern:
        </strong>
        <br />
        setIsVisible(prev => !prev)
      </div>

      <div className="warning-box" style={{
        background: isDarkMode ? '#7f6000' : '#fff3cd',
        borderLeftColor: isDarkMode ? '#ffc107' : '#ffc107'
      }}>
        <strong>Interview Tip:</strong> Toggle pattern is cleaner than 
        setIsVisible(!isVisible) as it always uses latest state value.
      </div>
    </div>
  );
}

export default ToggleExample;
