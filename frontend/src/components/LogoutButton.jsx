import React from 'react';
import axios from 'axios';

function Logout ({ token, setToken }) {
  const logout = async () => {
    try {
      await axios.post('http://localhost:5008/admin/auth/logout', {}, {
        headers: {
          Authorization: token,
        }
      });
      localStorage.removeItem('token');
      // set token is null
      setToken(null);
    } catch (err) {
      alert(err.response.data.error);
    }
  }

  return (
    <button onClick={logout}>Logout</button>
  );
}

export default Logout;
