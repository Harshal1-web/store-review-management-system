import React, { useEffect, useState } from 'react';
import { jsonFetch } from '../api';

export default function StoresList(){
  const [stores, setStores] = useState([]);
  const [err, setErr] = useState('');

  useEffect(()=>{
    (async ()=>{
      try{
        const out = await jsonFetch('/stores');
        setStores(out);
      } catch(e){
        setErr(e.message);
      }
    })();
  },[]);

  return (
    <div>
      <h2>All Stores</h2>
      {err && <p style={{color:'red'}}>{err}</p>}

      {stores.map(s=>(
        <div key={s.id} style={{ border:'1px solid #ccc', padding:10, marginBottom:8 }}>
          <strong>{s.name}</strong>
          <p>{s.address}</p>
          <p>Overall Rating: {s.overallRating}</p>
          <p>Your Rating: {s.userRating ?? 'Not yet rated'}</p>

          <button onClick={async ()=>{
            const r = prompt("Enter rating 1-5");
            if(!r) return;

            try{
              await jsonFetch(`/stores/${s.id}/rating`, {
                method:'POST',
                body:JSON.stringify({ rating:r })
              });
              alert('Saved!');
            } catch(e){
              alert(e.message);
            }
          }}>
            Rate
          </button>
        </div>
      ))}
    </div>
  );
}
