export default function Item({ item, setInitialItems }) {
  function deleteItem() {
    setInitialItems((items) => items.filter((i) => i.id !== item.id));
  }
  function updatePacked() {
    setInitialItems((items) =>
      items.map((i) => (i.id === item.id ? { ...i, packed: !i.packed } : i))
    );
  }
  return (
    <li key={item.id} className="item">
      <input type="checkbox" checked={item.packed} onChange={updatePacked} />
      <span
        className="item-description"
        style={item.packed ? { textDecoration: "line-through" } : {}}
      >
        {item.quantity} {""}
        {item.description}
      </span>
      <button onClick={deleteItem}>❌</button>
    </li>
  );
}
