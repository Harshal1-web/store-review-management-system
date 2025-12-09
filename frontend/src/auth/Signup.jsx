import React, { useState } from 'react';
import { jsonFetch, setToken } from '../api';

export default function Signup({ onDone }){
  const [form, setForm] = useState({
    name:'',
    email:'',
    address:'',
    password:''
  });

  const [err, setErr] = useState('');

  const submit = async e => {
    e.preventDefault();
    try{
      const out = await jsonFetch('/auth/signup', {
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
      <input placeholder="Full Name (20-60 chars)" value={form.name}
        onChange={e=>setForm({...form,name:e.target.value})} />

      <input placeholder="Email" value={form.email}
        onChange={e=>setForm({...form,email:e.target.value})} />

      <input placeholder="Address (max 400)" value={form.address}
        onChange={e=>setForm({...form,address:e.target.value})} />

      <input placeholder="Password" type="password" value={form.password}
        onChange={e=>setForm({...form,password:e.target.value})} />

      <button>Signup</button>
      {err && <p style={{color:'red'}}>{err}</p>}
    </form>
  );
}
