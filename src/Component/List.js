import React, { useState } from "react";
import Item from "./Item";
export default function List({ initialItems, setInitialItems }) {
  const [sortBy, setSortBy] = useState("asc");

  function handleSort(e) {
    const value = e.target.value;
    setSortBy(value);

    if (value === "asc") {
      setInitialItems((items) => items.slice().sort((a, b) => a.id - b.id));
    } else if (value === "desc") {
      setInitialItems((items) =>
        items.slice().sort((a, b) => a.description.localeCompare(b.description))
      );
    } else if (value === "packed") {
      setInitialItems((items) =>
        items.slice().sort((a, b) => a.packed - b.packed)
      );
    }
  }

  function clear() {
    setInitialItems([]);
  }
  return (
    <div className="list">
      <ul>
        {initialItems.map((item) => (
          <Item item={item} setInitialItems={setInitialItems} />
        ))}
      </ul>

      <div className="actions">
        <select value={sortBy} onChange={(e) => handleSort(e)}>
          <option value="asc">Sort by order input</option>
          <option value="desc">Sort by description</option>
          <option value="packed">Sort by packed status</option>
        </select>

        <button onClick={clear}>Clear</button>
      </div>
    </div>
  );
}
