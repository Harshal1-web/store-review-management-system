import React, { useState } from 'react';
import Login from './auth/Login';
import Signup from './auth/Signup';
import StoresList from './user/StoresList';

export default function App(){
  const [page, setPage] = useState('login');

  return (
    <div style={{ padding:20 }}>
      <h1>Store Rating App</h1>
      <nav>
        <button onClick={()=>setPage('login')}>Login</button>
        <button onClick={()=>setPage('signup')}>Signup</button>
        <button onClick={()=>setPage('stores')}>Stores</button>
      </nav>

      {page==='login' && <Login onDone={()=>setPage('stores')}/>}
      {page==='signup' && <Signup onDone={()=>setPage('stores')}/>}
      {page==='stores' && <StoresList />}
    </div>
  );
}
