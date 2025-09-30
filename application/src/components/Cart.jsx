import React from 'react';

const Cart = ({ cartItems, removeItem, updateQuantity }) => {
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return <h2>Your cart is empty</h2>;
  }

  return (
    <div>
      <h2>Your Cart</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {cartItems.map(item => (
          <li key={item.id} style={{ marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <strong style={{ flex: '1 1 auto' }}>{item.title}</strong>
            <span>
              ${item.price.toFixed(2)} x {item.quantity}
            </span>
            <button
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              disabled={item.quantity === 1}
              style={{ padding: '4px 8px' }}
            >
              -
            </button>
            <button
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              style={{ padding: '4px 8px' }}
            >
              +
            </button>
            <button
              onClick={() => removeItem(item.id)}
              style={{ marginLeft: '10px', padding: '4px 8px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
      <h3>Total: ${totalPrice.toFixed(2)}</h3>
    </div>
  );
};

export default Cart;
