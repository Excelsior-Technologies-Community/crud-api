import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ItemList from './components/ItemList';
import ItemForm from './components/ItemForm';
import './App.css';

const API_URL = 'http://localhost:5000/api/items';

function App() {
  const [items, setItems] = useState([]);
  const [editingItem, setEditingItem] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.get(API_URL);
      setItems(response.data.data);
    } catch (err) {
      setError('Failed to fetch items. Make sure the backend is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (itemData) => {
    try {
      const response = await axios.post(API_URL, itemData);
      setItems([response.data.data, ...items]);
      setError('');
    } catch (err) {
      setError('Failed to create item');
      console.error(err);
    }
  };

  const handleUpdate = async (id, itemData) => {
    try {
      const response = await axios.put(`${API_URL}/${id}`, itemData);
      setItems(items.map(item => item._id === id ? response.data.data : item));
      setEditingItem(null);
      setError('');
    } catch (err) {
      setError('Failed to update item');
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        setItems(items.filter(item => item._id !== id));
        setError('');
      } catch (err) {
        setError('Failed to delete item');
        console.error(err);
      }
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>📦 CRUD API - Item Management</h1>
        <p>Create, Read, Update, and Delete Items</p>
      </header>

      <div className="container">
        {error && <div className="error-message">{error}</div>}

        <ItemForm
          onSubmit={editingItem ? 
            (data) => handleUpdate(editingItem._id, data) : 
            handleCreate
          }
          initialData={editingItem}
          isEditing={!!editingItem}
          onCancel={() => setEditingItem(null)}
        />

        {loading ? (
          <div className="loading">Loading items...</div>
        ) : (
          <ItemList
            items={items}
            onEdit={setEditingItem}
            onDelete={handleDelete}
          />
        )}
      </div>
    </div>
  );
}

export default App;