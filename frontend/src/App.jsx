// C:\Users\Msoom Ali\FWED\frontend\src\App.jsx

import { useEffect, useState } from "react";
import axios from "axios";
import { lazy, Suspense} from "react";

const UserForm = lazy(() => import("./components/UserForm"));

function App() {
  const [users, setUsers] = useState([]);
  const [editUser, setEditUser] = useState(null);

const fetchUsers = async () => {
  const res = await axios.get("http://localhost:5000/api/users");
  setUsers(res.data);
};

useEffect(() => {
  const loadUsers = async () => {
    await fetchUsers();
  };

  loadUsers();
}, []);

  const deleteUser = async (id) => {
    await axios.delete(`http://localhost:5000/api/users/${id}`);
    fetchUsers();
  };

  return (
    <div className="container">
      <h1>MERN CRUD APP</h1>

<Suspense fallback={<h2>Loading...</h2>}>
  <UserForm
    fetchUsers={fetchUsers}
    editUser={editUser}
    setEditUser={setEditUser}
  />
</Suspense>
      <div className="card-container">
        {users.map((user) => (
          <div className="card" key={user._id}>
            <h3>{user.name}</h3>
            <p>{user.email}</p>

            <button onClick={() => setEditUser(user)}>
              Edit
            </button>

            <button onClick={() => deleteUser(user._id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;