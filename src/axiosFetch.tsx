import { useEffect, useState } from "react";
import axios from "axios";

export default function UserList() {
    const [users, setUsers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    useEffect(() => {
        axios.get("https://jsonplaceholder.typicode.com/users")
            .then(res => setUsers(res.data))
            .catch(() => setError("Failed to fetch users"))
            .finally(() => setLoading(false));
        }, []);
        if (loading) return <p>Loading...</p>;
        if (error) return <p>{error}</p>;
    return <ul>{users.map(u => <li key={u.id}>{u.name}</li>)}</ul>;
}