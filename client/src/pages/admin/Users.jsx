import { useEffect, useState } from "react";
import { getUsers } from "../../services/adminUserService";
import "../../styles/adminUsers.css";

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const data = await getUsers();
      setUsers(data);
    } catch (error) {
      console.error(error);
      alert("Failed to load users");
    }
  };

  return (
    <div className="admin-users">

      <h1>Registered Users</h1>

      <table className="users-table">

        <thead>
          <tr>
            <th>User ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Address</th>
            <th>Registered On</th>
          </tr>
        </thead>

        <tbody>

          {users.length > 0 ? (

            users.map((user) => (

              <tr key={user.user_id}>

                <td>{user.user_id}</td>

                <td>{user.name}</td>

                <td>{user.email}</td>

                <td>{user.phone}</td>

                <td>{user.address}</td>

                <td>
                  {new Date(user.created_at).toLocaleString()}
                </td>

              </tr>

            ))

          ) : (

            <tr>
              <td colSpan="6">No Users Found</td>
            </tr>

          )}

        </tbody>

      </table>

    </div>
  );
}

export default Users;