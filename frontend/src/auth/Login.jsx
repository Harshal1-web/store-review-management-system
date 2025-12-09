import React, { useState } from 'react';
import { jsonFetch, setToken } from '../api';

export default function Login({ onDone }){
  const [form, setForm] = useState({ email:'', password:'' });
  const [err, setErr] = useState('');

  const submit = async e => {
    e.preventDefault();
    try{
      const out = await jsonFetch('/auth/login', {
        method:'POST',
        body:JSON.stringify(form)
      });
      setToken(out.token);
      onDone && onDone();
    } catch(e){
      setErr(e.message);
    }
  };

  return (
    <form onSubmit={submit}>
      <input placeholder="Email" value={form.email}
        onChange={e=>setForm({...form,email:e.target.value})} />
      <input placeholder="Password" type="password" value={form.password}
        onChange={e=>setForm({...form,password:e.target.value})} />

      <button>Login</button>
      {err && <p style={{color:'red'}}>{err}</p>}
    </form>
  );
}
