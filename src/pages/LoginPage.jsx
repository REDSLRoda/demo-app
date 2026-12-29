import { useState } from 'react';                // remembers values
import { useNavigate } from 'react-router-dom';  // changes the page
import { validatePhone } from '../services/validatePhone';
import { useAuth } from '../context/AuthContext'; // reads login state

export default function LoginPage() {
  // All hooks go here, inside the component
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  // Runs when the form is submitted
  function handleSubmit(event) {
    event.preventDefault();                       // stop the page reloading
    const message = validatePhone(phone.trim());  // check the number
    setError(message);                            // show or clear the error
    if (!message) {
      login();                                    // remember we're logged in
      navigate('/users');                         // go to the list
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Login</h1>
      <label htmlFor="phone">Phone number</label>
      <input id="phone" type="tel" value={phone}
        onChange={(e) => setPhone(e.target.value)} />
      <button type="submit">Login</button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}