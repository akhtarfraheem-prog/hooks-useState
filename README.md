# 🎯 React useState Hook - Complete Interview Preparation Guide

A comprehensive React application demonstrating all essential `useState` hook concepts with practical, interview-focused examples.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📚 What You'll Learn

### 1. **Basic Counter** ✅
- Fundamental useState syntax
- State initialization
- State updates and re-renders
- Understanding state persistence

**Key Interview Points:**
- `useState` returns an array: `[currentState, setterFunction]`
- Initial state is passed as argument
- Calling setter function triggers re-render
- State is preserved between re-renders

---

### 2. **Multiple State Variables** ✅
- Managing multiple independent states
- Separation of concerns
- Hook call order importance

**Key Interview Points:**
- Multiple `useState` calls in one component
- Each state is independent
- Order of hooks must remain consistent
- Don't call hooks conditionally

---

### 3. **Toggle Pattern** ✅
- Boolean state management
- Toggle implementation
- Conditional rendering
- Dark mode example

**Key Interview Points:**
- Clean toggle: `setState(prev => !prev)`
- Common for modals, dropdowns, show/hide
- Always use functional update for toggles

---

### 4. **Previous State Pattern** 🔥 CRITICAL
- Most important concept for interviews
- Functional updates
- Avoiding stale closures
- Batched updates

**Key Interview Points:**
- ❌ `setCount(count + 1)` - Uses stale value
- ✅ `setCount(prev => prev + 1)` - Always uses latest
- React batches state updates
- Essential for async scenarios
- Prevents bugs in rapid updates

**Why is this critical?**
Multiple state updates in the same render cycle use the same initial value without functional form. This is a extremely common interview question!

---

### 5. **Object State** 🎯
- Managing complex state objects
- Immutable updates
- Spread operator usage
- Avoiding common pitfalls

**Key Interview Points:**
- Must spread previous state: `{...prevState, key: newValue}`
- React doesn't merge objects automatically
- Always create new object reference
- Don't mutate state directly

**Common Mistake:**
```javascript
// ❌ Wrong - Loses other properties
setUser({ name: 'New Name' })

// ✅ Correct - Preserves other properties
setUser(prev => ({ ...prev, name: 'New Name' }))
```

---

### 6. **Array State** 🎯
- Array manipulation without mutation
- CRUD operations
- Immutable array methods
- Filter, map, spread operator

**Key Interview Points:**
- Add: `[...prevArray, newItem]`
- Remove: `array.filter((_, i) => i !== index)`
- Update: `array.map((item, i) => i === index ? newItem : item)`
- ❌ Never use: `push()`, `pop()`, `splice()` - these mutate!

---

### 7. **Lazy Initialization** 🚀
- Performance optimization
- Expensive computations
- Initial value as function
- When to use lazy initialization

**Key Interview Points:**
- Pass function: `useState(() => expensiveCalc())`
- Function executes ONLY on first render
- Improves performance
- Use for: localStorage reads, complex calculations, large JSON parsing

```javascript
// ❌ Runs every render
const [state, setState] = useState(expensiveFunction())

// ✅ Runs only once
const [state, setState] = useState(() => expensiveFunction())
```

---

### 8. **Async State Updates** ⚡
- Asynchronous nature of setState
- Batched updates
- React 18+ automatic batching
- Working with updated state

**Key Interview Points:**
- `setState` is asynchronous
- Can't read updated state immediately after `setState`
- React batches updates for performance
- Use functional updates or useEffect for dependent logic
- React 18+ batches ALL updates automatically

**Common Interview Question:**
"Why can't I see the updated state immediately after setState?"

**Answer:** setState is asynchronous. State updates are scheduled and batched for performance. The component needs to re-render to reflect the new state.

---

## 🎓 Interview Preparation Checklist

### Must Know Concepts:
- [ ] Basic useState syntax and usage
- [ ] Functional updates with previous state
- [ ] Object state updates with spread operator
- [ ] Array state updates without mutation
- [ ] Lazy initialization for performance
- [ ] Asynchronous nature of setState
- [ ] State batching behavior
- [ ] When to use multiple states vs single object
- [ ] Common pitfalls and how to avoid them

### Common Interview Questions:

1. **What does useState return?**
   - An array with two elements: current state value and setter function

2. **How do you update state based on previous state?**
   - Use functional update: `setState(prev => newValue)`

3. **Why use functional updates?**
   - Ensures you're working with latest state
   - Prevents stale closure issues
   - Essential for batched updates

4. **How to update object state?**
   - Use spread operator: `setState(prev => ({ ...prev, key: value }))`

5. **How to update array state?**
   - Use immutable methods: spread, filter, map
   - Never mutate: avoid push, pop, splice

6. **What is lazy initialization?**
   - Passing function to useState for expensive initial values
   - Executes only on first render

7. **Is setState synchronous or asynchronous?**
   - Asynchronous - updates are batched for performance

8. **Can you use multiple useState hooks?**
   - Yes, each operates independently
   - Order must remain consistent

---

## 💡 Best Practices

1. **Always use functional updates when new state depends on previous state**
   ```javascript
   setCount(prev => prev + 1)
   ```

2. **Spread operator for objects and arrays**
   ```javascript
   setUser(prev => ({ ...prev, name: 'New' }))
   setItems(prev => [...prev, newItem])
   ```

3. **Lazy initialization for expensive computations**
   ```javascript
   useState(() => expensiveFunction())
   ```

4. **Separate independent states**
   ```javascript
   const [name, setName] = useState('')
   const [age, setAge] = useState(0)
   ```

5. **Never mutate state directly**
   ```javascript
   // ❌ Wrong
   items.push(newItem)
   setItems(items)
   
   // ✅ Correct
   setItems(prev => [...prev, newItem])
   ```

---

## 🐛 Common Pitfalls to Avoid

1. **Mutating state directly**
2. **Not spreading when updating objects**
3. **Using current state value instead of functional update**
4. **Calling hooks conditionally**
5. **Expecting synchronous state updates**
6. **Not using lazy initialization for expensive values**

---

## 🎨 Project Structure

```
src/
├── App.jsx                       # Main app component
├── main.jsx                      # Entry point
├── index.css                     # Global styles
└── components/
    ├── BasicCounter.jsx          # Example 1: Foundation
    ├── MultipleStates.jsx        # Example 2: Multiple states
    ├── ToggleExample.jsx         # Example 3: Boolean toggles
    ├── PreviousState.jsx         # Example 4: CRITICAL concept
    ├── ObjectState.jsx           # Example 5: Object updates
    ├── ArrayState.jsx            # Example 6: Array operations
    ├── LazyInitialization.jsx    # Example 7: Performance
    └── AsyncState.jsx            # Example 8: Async behavior
```

---

## 🔥 Interview Tips

1. **Explain as you code** - Interviewers want to hear your thought process
2. **Mention immutability** - Show you understand React's principles
3. **Know when to use functional updates** - This separates junior from senior
4. **Understand the async nature** - Common follow-up question
5. **Practice explaining trade-offs** - Multiple states vs single object state

---

## 📖 Additional Resources

- [React Official Docs - useState](https://react.dev/reference/react/useState)
- [React Beta Docs - State Management](https://react.dev/learn/state-a-components-memory)
- [Kent C. Dodds - useState Lazy Initialization](https://kentcdodds.com/blog/use-state-lazy-initialization-and-function-updates)

---

## 🎯 Ready for Your Interview!

After working through all these examples, you should be confident in:
- ✅ Explaining useState fundamentals
- ✅ Implementing proper state updates
- ✅ Avoiding common pitfalls
- ✅ Answering follow-up questions
- ✅ Writing production-quality code

**Good luck with your interview! 🚀**

---

## 📝 Quick Reference

```javascript
// Basic
const [state, setState] = useState(initialValue)

// Functional update
setState(prevState => newState)

// Object update
setState(prev => ({ ...prev, key: value }))

// Array add
setState(prev => [...prev, newItem])

// Array remove
setState(prev => prev.filter((_, i) => i !== index))

// Toggle
setState(prev => !prev)

// Lazy init
useState(() => expensiveFunction())
```

---

Made with ❤️ for React developers preparing for interviews
