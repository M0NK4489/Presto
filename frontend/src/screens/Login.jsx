import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function Login ({ token, setTokenFunction }) {
  console.log('call Login() function');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Clear the token when the component mounts
    setTokenFunction(null);
  }, []);

  const login = async () => {
    try {
      const response = await axios.post('http://localhost:5008/admin/auth/login', {
        email,
        password,
      });
      // set the token to the app
      setTokenFunction(response.data.token);
      console.log('login token:' + response.data.token);
      navigate('/dashboard');
    } catch (err) {
      alert(err.response.data.error);
    }
  }

  return (
  <>
    Email : <input type="text" onChange={e => setEmail(e.target.value)} value={email} /> <br />
    Password : <input type="text" onChange={e => setPassword(e.target.value)} value={password} /> <br />
    <button onClick={login}>Login</button>
    <div>
      <p>Don&apos;t have an account? <Link to="/register">Register here!</Link></p>
    </div>
  </>
  );
}

export default Login;
