import { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://localhost:8000";

function Display_Inventory({ inventory, setInventory }) {
  useEffect(() => {
    const fetchInventory = async () => {
      try {
        const response = await axios.get(API_URL);
        setInventory(response.data);
      } catch (error) {
        console.error("Error fetching inventory:", error);
      }
    };

    fetchInventory();
  }, [setInventory]);

  return (
    <div>
      <h1>Inventory Management</h1>
      // Component 1: Display Inventory
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Product Name</th>
            <th>Quantity</th>
            <th>Price</th>
          </tr>
        </thead>

        <tbody>
          {inventory.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.prodname}</td>
              <td>{item.qty}</td>
              <td>{item.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Component 2: Add Inventory
function AddInventory({ setInventory }) {
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [qty, setQty] = useState("");
  const [price, setPrice] = useState("");

  const SubmitEvent = async (e) => {
    e.preventDefault();

    const newItem = {
      id,
      prodname: name,
      qty,
      price,
    };

    try {
      const response = await axios.post(API_URL + "/add", newItem);

      setInventory(response.data);

      setId("");
      setName("");
      setQty("");
      setPrice("");
    } catch (error) {
      console.error("Error adding inventory:", error);
    }
  };

  return (
    <div>
      <h1>Inventory Management1</h1>

      <form onSubmit={SubmitEvent}>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Product Name</th>
              <th>Quantity</th>
              <th>Price</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>
                <input
                  type="number"
                  value={id}
                  onChange={(e) => setId(e.target.value)}
                  required
                />
              </td>

              <td>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </td>

              <td>
                <input
                  type="number"
                  value={qty}
                  onChange={(e) => setQty(e.target.value)}
                  required
                />
              </td>

              <td>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  required
                />
              </td>
            </tr>
          </tbody>
        </table>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export { Display_Inventory, AddInventory };
