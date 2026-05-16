import React, { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

function Register ({ token, setTokenFunction }) {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [name, setName] = React.useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Clear the token when the component mounts
    setTokenFunction(null);
  }, []);

  const register = async () => {
    try {
      const response = await axios.post('http://localhost:5008/admin/auth/register', {
        email,
        password,
        name
      });
      // set the token to the app
      setTokenFunction(response.data.token);
      console.log('register token:' + response.data.token);
      navigate('/dashboard');
    } catch (err) {
      alert(err.response.data.error);
      console.log('error' + err.response.data.error);
    }
  }

  return (
  <>
    Email : <input type="text" onChange={e => setEmail(e.target.value)} value={email} /> <br />
    Password : <input type="text" onChange={e => setPassword(e.target.value)} value={password} /> <br />
    Name : <input type="text" onChange={e => setName(e.target.value)} value={name} /> <br />
    <button onClick={() => register()}>Register</button>
    <div>
      <p>Have an account? <Link to="/login">Log in here!</Link></p>
    </div>
  </>
  );
}

export default Register;
