import React, { useEffect, useState } from "react";

function Form({ selectedUser, onSubmit, onCancel }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    if (selectedUser) {
      setName(selectedUser.name || "");
      setEmail(selectedUser.email || "");
      setPhone(selectedUser.phone || "");
    } else {
      resetForm();
    }
  }, [selectedUser]);

  const resetForm = () => {
    setName("");
    setEmail("");
    setPhone("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit({ name, email, phone });
    resetForm();
  };

  return (
    <form className="card p-3 mb-3" onSubmit={handleSubmit}>
      <h5>{selectedUser ? "Edit User" : "Add User"}</h5>

      <input className="form-control mt-2"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input className="form-control mt-2"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input className="form-control mt-2"
        placeholder="Phone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <div className="mt-3 text-end">
        <button className="btn btn-primary me-2">
          {selectedUser ? "Update" : "Submit"}
        </button>
        <button type="button" className="btn btn-danger" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default Form;


