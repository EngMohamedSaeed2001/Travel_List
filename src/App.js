import React, { useState } from "react";
import Logo from "./Component/Logo";
import Form from "./Component/Form";
import List from "./Component/List";
import Footer from "./Component/Footer";

export default function App() {
  const [initialItems, setInitialItems] = useState([
    { id: 1, description: "Passports", quantity: 2, packed: false },
    { id: 2, description: "Socks", quantity: 12, packed: true },
    { id: 3, description: "Shampoo", quantity: 10, packed: false },
  ]);

  return (
    <div className="app">
      <Logo />
      <Form setInitialItems={setInitialItems} />
      <List initialItems={initialItems} setInitialItems={setInitialItems} />
      <Footer initialItems={initialItems} />
    </div>
  );
}
