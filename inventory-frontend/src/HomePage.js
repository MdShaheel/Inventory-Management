import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import "./HomePage.css";

function HomePage() {
  const navigate = useNavigate();

  const email = localStorage.getItem("email");
  const token = localStorage.getItem("token");

  const [products, setProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [searchText,setSearchText] = useState("");

  const [name, setName] = useState("");
  const [sku, setSku] = useState("");
  const [category, setCategory] = useState("");
  const [quantity, setQuantity] = useState(0);
  const [price, setPrice] = useState(0);

  const fetchProducts = useCallback(async () => {
    const response = await fetch("http://localhost:8080/products", {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (response.status === 401){
      localStorage.clear();
      navigate("/Login");
      return;
    }

    const data = await response.json();
    setProducts(data);
  }, [token, navigate]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const addItem = async () => {
    const newItem = { itemName: name, sku, category, quantity, price };

    await fetch("http://localhost:8080/addItem", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(newItem),
    });

    setShowModal(false);
    fetchProducts();
  };

  const deleteItem = async (id) => {
    const response = await fetch(`http://localhost:8080/product/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!response.ok) return;
    fetchProducts();
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setName(item.itemName);
    setSku(item.sku);
    setCategory(item.category || "");
    setQuantity(item.quantity);
    setPrice(item.price);
    setShowModal(true);
  };

  const saveEdit = async () => {
    const updatedItem = { itemName: name, sku, category, quantity, price };

    const response = await fetch(
      `http://localhost:8080/product/${editingItem.id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(updatedItem),
      }
    );

    if (!response.ok) return;

    setShowModal(false);
    setEditingItem(null);
    fetchProducts();
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/Login");
  };

  const totalItems = products.length;
  const totalUnits = products.reduce((s, p) => s + p.quantity, 0);
  const totalValue = products.reduce((s, p) => s + p.value, 0);

  return (
    <div className="Inventory-container">
      <div className="main-topbar">
        <header className="top-bar">
          <div>
            <h1 id="Main-title">Inventory Management</h1>
            <p>Manage your inventory items and stocks</p>
            <button className="add-btn" onClick={() => setShowModal(true)}>
              + Add Item
            </button>
            <input className="search-btn" value={searchText} onChange={(e) => (setSearchText(e.target.value))} type="text" placeholder="Search by name"/>
          </div>
          <button className="logout-btn" onClick={handleLogout}>
            Log Out
          </button>
        </header>

        <div className="stats">
          <div className="card"><h3>Total Items</h3><p>{totalItems}</p></div>
          <div className="card"><h3>Total Units</h3><p>{totalUnits}</p></div>
          <div className="card"><h3>Total Value</h3><p>${totalValue}</p></div>
        </div>
      </div>

      <div className="content-area">
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ITEM NAME</th>
                <th>SKU</th>
                <th>CATEGORY</th>
                <th>QUANTITY</th>
                <th>PRICE</th>
                <th>VALUE</th>
                <th>STATUS</th>
                <th>LAST UPDATED</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {products.filter((p)=>p.itemName.toLowerCase().includes(searchText.toLowerCase())).map((p) => (
                <tr key={p.id}>
                  <td>{p.itemName}</td>
                  <td>{p.sku}</td>
                  <td>{p.category}</td>
                  <td>{p.quantity}</td>
                  <td>{p.price}</td>
                  <td>{p.value.toFixed(2)}</td>
                  <td>{p.status}</td>
                  <td>{p.lastUpdated}</td>
                  <td>
                    <div className="action-buttons">
                      <button onClick={() => openEditModal(p)}>✏️</button>
                      <button className="delete-btn" onClick={() => deleteItem(p.id)}>🗑</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <h2>{editingItem ? "Edit Item" : "Add Item"}</h2>
            <label htmlFor="">Item Name</label>
            <input placeholder="Item Name" value={name} onChange={(e) => setName(e.target.value)} />
            <label htmlFor="">SKU</label>
            <input placeholder="SKU" value={sku} onChange={(e) => setSku(e.target.value)} />
            <label htmlFor="">Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="">Select Category</option>
              <option value="Electronics">Electronics</option>
              <option value="Accessories">Accessories</option>
              <option value="Office">Office</option>
            </select>
            <label>Quantity</label>
            <input type="number" value={quantity} onChange={(e) => setQuantity(+e.target.value)} />
            <label htmlFor="">Price</label>
            <input type="number" value={price} onChange={(e) => setPrice(+e.target.value)} />
            <button onClick={editingItem ? saveEdit : addItem}>
              {editingItem ? "Save Changes" : "Add Item"}
            </button>
            <button onClick={() => setShowModal(false)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default HomePage;
