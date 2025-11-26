import React, { useEffect, useState } from "react";
import { getUsers, addUser, updateUser, deleteUser } from "./Api";
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", age: "" });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    setUsers(await getUsers());
  }

  async function handleSubmit() {
    if (editId) {
      await updateUser(editId, form);
      setEditId(null);
    } else {
      await addUser(form);
    }
    setForm({ name: "", email: "", age: "" });
    loadUsers();
  }

  async function handleDelete(id) {
    await deleteUser(id);
    loadUsers();
  }

  function handleEdit(user) {
    setForm(user);
    setEditId(user._id);
  }

  return (
    <div className="container">
      <h1 style={{ marginLeft: "35.9%"}}>User Management System</h1>

      <form onSubmit={handleSubmit} className="user-form">
  <div className="form-group">
    <label htmlFor="name">Name</label>
    <input
      id="name"
      type="text"
      placeholder="Enter name"
      value={form.name}
      onChange={(e) => setForm({ ...form, name: e.target.value })}
      required
    />
  </div>

  <div className="form-group">
    <label htmlFor="email">Email</label>
    <input
      id="email"
      type="email"
      placeholder="Enter email"
      value={form.email}
      onChange={(e) => setForm({ ...form, email: e.target.value })}
      required
    />
  </div>

  <div className="form-group">
    <label htmlFor="age">Age</label>
    <input
      id="age"
      type="number"
      placeholder="Enter age"
      value={form.age}
      onChange={(e) => setForm({ ...form, age: e.target.value })}
      required
    />
  </div>

  <button type="submit" className="btn-primary">
    {editId ? "Update" : "Add"} User
  </button>
</form>

   <ul className="user-list">
  {users.length > 0 ? (
    users.map((u) => (
      <li key={u._id} className="user-item">
        <div className="user-info">
          <strong>{u.name}</strong>
          <span>{u.email}</span>
          <span>{u.age} years</span>
        </div>
        <div className="user-actions">
          <button className="btn-edit" onClick={() => handleEdit(u)}>
            Edit
          </button>
          <button className="btn-delete" onClick={() => handleDelete(u._id)}>
            Delete
          </button>
        </div>
      </li>
    ))
  ) : (
    <p className="no-users">No users found</p>
  )}
</ul>

    </div>
  );
}

export default App;
