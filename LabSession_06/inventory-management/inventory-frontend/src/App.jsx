import { useState } from "react";

import { Display_Inventory, AddInventory } from "./components/to_inventory";

import "./App.css";

function App() {
  const [inventory, setInventory] = useState([]);

  return (
    <div>
      <Display_Inventory inventory={inventory} setInventory={setInventory} />

      <AddInventory setInventory={setInventory} />
    </div>
  );
}

export default App;
