import React from 'react';
import { Routes, Route, BrowserRouter, Navigate } from 'react-router-dom';

import Dashboard from './screens/Dashboard';
import Register from './screens/Register';
import Login from './screens/Login';
import EditPresentation from './screens/EditPresentation';
import PreviewPres from './screens/PreviewPres';

function App () {
  const [store, setStore] = React.useState({ presentations: [] })
  const [token, setToken] = React.useState(null);

  // set token in local storage
  const setTokenAbstract = (token) => {
    setToken(token);
    localStorage.setItem('token', token);
  }

  return (
    <>
        <BrowserRouter>
          <Routes>

            <Route
              path="/"
              element={token ? <Navigate to="/dashboard" /> : <Navigate to="/register" />}
            />
            <Route path="/register" element={<Register token={token} setTokenFunction={setTokenAbstract}/>} />
            <Route path="/login" element={<Login token={token} setTokenFunction={setTokenAbstract}/>} />
            <Route path="/dashboard" element={<Dashboard token={token} setTokenFunction={setTokenAbstract} store={store} setStore={setStore}/>} />
            <Route path="/slides/:id" element={<EditPresentation token={token} store={store} setStore={setStore}/>} /> {/* Define the route for EditPresentation */}
            <Route path="/preview/:id" element={<PreviewPres token={token} store={store} setStore={setStore}/>} />
          </Routes>
        </BrowserRouter>
    </>
  );
}

export default App;
