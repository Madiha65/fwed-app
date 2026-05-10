//C:\Users\Msoom Ali\FWED\frontend\src\components\UserForm.js
import { useState } from "react";
import axios from "axios";

function UserForm({ fetchUsers, editUser, setEditUser }) {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleEdit = (user) => {
    setName(user.name);
    setEmail(user.email);
  };

  if (editUser && name === "" && email === "") {
    handleEdit(editUser);
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = { name, email };

    if (editUser) {

      await axios.put(
        `http://localhost:5000/api/users/${editUser._id}`,
        formData
      );

      setEditUser(null);

    } else {

      await axios.post(
        "http://localhost:5000/api/users",
        formData
      );
    }

    setName("");
    setEmail("");

    fetchUsers();
  };

  return (
    <form onSubmit={handleSubmit}>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <button type="submit">
        {editUser ? "Update User" : "Add User"}
      </button>

    </form>
  );
}

export default UserForm;