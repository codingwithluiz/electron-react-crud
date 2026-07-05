import { useEffect, useState } from "react"

function App() {
    const [users, setUsers] = useState([]);
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [editingId, setEditingId] = useState(null);

    async function loadUsers() {
        const data = await window.api.getUsers();
        setUsers(data);
    }


    useEffect(() => {
        loadUsers();
    }, []);

    async function saveUser() {
        if (!name || !email) {
            return;
        }

        if (editingId) {
            await window.api.updateUser(editingId, {
                name, email
            })
            setEditingId(null);
        } else {
            await window.api.createUser({
                name, email
            })
        }

        setName("");
        setEmail("");
        loadUsers();
    }

    async function deleteUser(id) {
        await window.api.deleteUser(id);
        loadUsers();

    }

    function editUser(user) {
        setEditingId(user.id);
        setName(user.name);
        setEmail(user.email);

    }


    return (
        <div className="container"
            style={{
                padding: "20px",
                maxWidth: "800px",
                margin: "0 auto"
            }}
        >
            <h1>User CRUD</h1>

            <div className="form-row"
                style={{
                    display: "flex",
                    gap: "10px",
                    marginBottom: "20px"
                }}
            >
                <input
                    placeholder="Name"
                    value={name}
                    onChange={e => setName(e.target.value)}
                />

                <input
                    placeholder="Email"
                    value={email}
                    onChange={e =>
                        setEmail(
                            e.target.value
                        )
                    }
                />

                <button className="btn btn-primary" onClick={saveUser}>
                    {editingId ? "Update" : "Add"}
                </button>
            </div>

            <div className="card">
                <table className="users-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                            <tr key={user.id}>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>
                                    <button className="btn btn-edit" onClick={() => editUser(user)}>Edit</button>
                                    <button
                                        className="btn btn-delete"
                                        onClick={() => deleteUser(user.id)}
                                    >
                                        Delete
                                    </button>
                                </td>

                            </tr>
                        ))}
                    </tbody>

                </table>

            </div>
        </div>
    )
}

export default App;