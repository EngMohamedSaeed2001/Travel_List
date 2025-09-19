export default function Footer({ initialItems }) {
  if (!initialItems.length)
    return (
      <p>
        <em>Start adding some items to your packing list 🚀</em>
      </p>
    );
  const itemPacked = initialItems.filter((item) => item.packed).length;
  const itemTotal = initialItems.length;
  const perc = ((itemPacked / itemTotal) * 100).toFixed(0);
  return (
    <footer className="stats">
      <em>
        You have {itemTotal} items on your list, and you already packed{" "}
        {itemPacked} ( {perc}%)
      </em>
    </footer>
  );
}
