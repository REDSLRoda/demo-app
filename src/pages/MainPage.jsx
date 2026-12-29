import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getUsers } from '../services/api';
import SearchBar from '../components/SearchBar';

export default function MainPage() {
  const [users, setUsers] = useState([]);       // the data
  const [search, setSearch] = useState('');     // what's typed
  const [loading, setLoading] = useState(true); // still waiting?
  const [error, setError] = useState('');       // what went wrong

  // Runs after the page first appears; [] means don't repeat on every change
  useEffect(() => {
    getUsers()
      .then(setUsers)                          // success: save the users
      .catch((err) => setError(err.message))   // failure: save the message
      .finally(() => setLoading(false));       // either way: stop loading
  }, []);

  // Keep names containing the search text, ignoring capitals
  const filtered = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p>Loading...</p>;
  if (error) return <p role="alert">{error}</p>;

  return (
    <div>
      <h1>Users</h1>
      <SearchBar value={search} onChange={setSearch} />
      {filtered.length === 0 && <p>No users found</p>}
      <ul>
        {/* One list item per user; key helps React tell them apart */}
        {filtered.map((user) => (
          <li key={user.id}>
            <Link to={`/users/${user.id}`}>{user.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}