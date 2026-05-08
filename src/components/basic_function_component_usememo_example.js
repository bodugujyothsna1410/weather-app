import React, { useState, useMemo } from 'react';

function ItemList() {
  const [items] = useState([
    { id: 1, name: 'Apple', price: 1.0 },
    { id: 2, name: 'Banana', price: 0.5 },
    { id: 3, name: 'Orange', price: 0.75 },
  ]);
  const [selectedItemId, setSelectedItemId] = useState(1);

  // Simulate an expensive calculation, e.g., finding a complex value related to the selected item
  const expensiveCalculation = (itemId) => {
    console.log('Performing expensive calculation...');
    // Simulate a delay for the expensive calculation
    let result = 0;
    for (let i = 0; i < 1e7; i++) {
      result += i;
    }
    const selectedItem = items.find(item => item.id === itemId);
    return selectedItem ? selectedItem.price * result : 0;
  };

  // Memoize the result of the expensive calculation
  const memoizedValue = useMemo(() => expensiveCalculation(selectedItemId), [selectedItemId]);

  return (
    <div>
      <h1>Items</h1>
      <ul>
        {items.map(item => (
          <li key={item.id} onClick={() => setSelectedItemId(item.id)}>
            {item.name}
          </li>
        ))}
      </ul>
      <h2>Selected Item Details</h2>
      <p>ID: {selectedItemId}</p>
      <p>Expensive Value: {memoizedValue}</p>
    </div>
  );
}

export default ItemList;