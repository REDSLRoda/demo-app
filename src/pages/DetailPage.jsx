import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getUser } from '../services/api';

export default function DetailPage() {
  const { id } = useParams();             // the number from /users/:id
  const [user, setUser] = useState(null); // nothing loaded yet
  const [error, setError] = useState('');

  // Fetch when the page opens, and again if the id changes
  useEffect(() => {
    getUser(id)
      .then(setUser)
      .catch((err) => setError(err.message));
  }, [id]);

  // What to show: an error, a loading message, or the user
  let content;
  if (error) {
    content = <p role="alert">{error}</p>;
  } else if (!user) {
    content = <p>Loading...</p>;
  } else {
    content = (
      <>
        <h1>{user.name}</h1>
        <p>Username: {user.username}</p>
        <p>Email: {user.email}</p>
        <p>Phone: {user.phone}</p>
        <p>Website: {user.website}</p>
        <p>Company: {user.company.name}</p>
        <p>City: {user.address.city}</p>
      </>
    );
  }

  return (
    <div>
      {/* Always visible, so you can go back even after an error */}
      <Link to="/users">← Back to users</Link>
      {content}
    </div>
  );
}