// import { useState } from 'react';
// import { useState } from 'react';
import './App.css';
import { useReducer } from 'react';

function reducer(state, action) {
  console.log('state', state);
  console.log('action', action);

  switch (action.type) {
    case 'ADD_ITEM': {
      const newItem = `Item ${state.length + 1}`;
      return [...state, newItem];
    }

    case 'REMOVE_ITEM': {
      return state.filter((_, i) => i !== action.idx);
    }

    case 'CLEAR_CART': {
      return [];
    }
  }
}

function App() {
  const [cart, dispatch] = useReducer(reducer, []);

  // const [cart, setCart] = useState([]);

  // function addItem() {
  //   const newItem = `Item ${cart.length + 1}`;
  //   setCart((cart) => [...cart, newItem]);
  // }

  // function removeItem(index) {
  //   setCart((cart) => cart.filter((_, i) => i !== index));
  // }

  // function clearCart() {
  //   setCart([]);
  // }

  return (
    <>
      <div style={{ padding: 20 }}>
        <h2>🛒 Cart using useState</h2>
        <ul>
          {cart.map((item, idx) => (
            <li key={item}>
              {item} &nbsp;
              <button
                onClick={() => dispatch({ type: 'REMOVE_ITEM', idx: idx })}
                style={{ marginTop: 10, fontSize: 12, background: 'yellow', color: '#000' }}>
                Remove
              </button>
            </li>
          ))}
        </ul>
        <button onClick={() => dispatch({ type: 'ADD_ITEM' })}>Add Item</button>
        &nbsp;
        <button onClick={() => dispatch({ type: 'CLEAR_CART' })}>Clear Cart</button>
        <p>Total items: {cart.length}</p>
      </div>
    </>
  );
}

export default App;
