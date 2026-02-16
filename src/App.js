import React, { useEffect, useState } from "react";
import { getData, addUser, updateUser, deleteUser } from "./api";
import Form from "./Form";
import Table from "./Table";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [users, setUsers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  // ---------- FETCH USERS ----------
  const fetchData = async () => {
    try {
      const response = await getData();
      setUsers(response.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ---------- ADD / UPDATE ----------
  const handleSubmitUser = async (user) => {
    try {
      if (selectedUser) {
        const res = await updateUser(selectedUser.id, user);
        setUsers(prev =>
          prev.map(u => (u.id === selectedUser.id ? res.data : u))
        );
      } else {
        const res = await addUser(user);
        setUsers(prev => [...prev, res.data]);
      }

      setShowForm(false);
      setSelectedUser(null);
    } catch (error) {
      console.error("Error saving user:", error);
    }
  };

  // ---------- DELETE ----------
  const handleDeleteUser = async (id) => {
    try {
      await deleteUser(id);
      setUsers(prev => prev.filter(u => u.id !== id));
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  // ---------- UI ----------
  return (
    <div className="container mt-4">
      <h2>User Management</h2>

      <button
        className="btn btn-success mb-3"
        onClick={() => {
          setSelectedUser(null);
          setShowForm(true);
        }}
      >
        Add User
      </button>

      {showForm && (
        <Form
          selectedUser={selectedUser}
          onSubmit={handleSubmitUser}
          onCancel={() => {
            setShowForm(false);
            setSelectedUser(null);
          }}
        />
      )}

      <Table
        users={users}
        editUser={(user) => {
          setSelectedUser(user);
          setShowForm(true);
        }}
        deleteUser={handleDeleteUser}
      />
    </div>
  );
}

export default App;

