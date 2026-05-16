import React from 'react';
import { Navigate } from 'react-router-dom';
import axios from 'axios';

import PresCard from '../components/PresCard'
import CustomAppBar from '../components/CustomAppBar';
import LogoutButton from '../components/LogoutButton';

const Dashboard = ({ token, setTokenFunction, store, setStore }) => {
  // list of presentations
  console.log('dashboard token:' + token);

  // run once - array list empty
  React.useEffect(() => {
    axios.get('http://localhost:5008/store', {
      headers: {
        Authorization: token,
      }
    }).then(response => {
      if (Object.keys(response.data.store.store).length !== 0) {
        setStore(response.data.store.store);
      }
    });
  }, []);

  console.log(store);

  // if token is null or undefined, redirect to login page
  if (token === null || token === 'null' || token === undefined) {
    return <Navigate to="/login" />;
  }

  return (
    <>
      <LogoutButton token={token} setToken={setTokenFunction} /><br />
      <CustomAppBar token={token} store={store} setStore={setStore}/>
      <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-evenly', flexWrap: 'wrap' }}>
      {store.presentations.map((presentation) => (
        <PresCard key={presentation} id={presentation.id} title={presentation.title} description={presentation.description} image={presentation.image} slideCount={presentation.slides.length} />
      ))}
      {/* <PresCard />
      <PresCard />
      <PresCard />
      <PresCard />
      <PresCard />
      <PresCard />
      <PresCard />
      <PresCard />
      <PresCard />
      <PresCard />
      <PresCard />
      <PresCard />
      <PresCard />
      <PresCard />
      <PresCard /> */}
      </div>
    </>
  );
}

export default Dashboard;
