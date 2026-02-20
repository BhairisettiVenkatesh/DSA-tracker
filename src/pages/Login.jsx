import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../store/AppContext';

export default function Login({ modal = false, onClose = null }){
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const { dispatch } = useApp();
  const nav = useNavigate();

  const submit = (e)=>{
    e.preventDefault();
    const trimmed = name.trim() || 'Developer';

    // basic password handling:
    // if password is provided (non-empty) treat as OK; otherwise ask user
    if(password.trim().length === 0){
      alert('Please enter a password to sign in.');
      return;
    }

    // Dispatch login (client-side)
    dispatch({ type:'LOGIN', payload: trimmed });

    // close modal if exists, else navigate
    if(onClose) onClose();
    else nav('/dashboard');
  };

  // modal rendering
  if(modal){
    return (
      <div className="modal" role="dialog" aria-modal="true">
        <div className="modal-card">
          <div className="modal-head">
            <h3 style={{margin:0}}>Welcome back</h3>
            <button className="ghost" onClick={() => onClose && onClose()}>Close</button>
          </div>

          <p className="small muted">Sign in to manage your DSA practice</p>

          <form onSubmit={submit} className="form-col" style={{marginTop:8}}>
            <label>Name</label>
            <input value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" />

            <label>Password</label>
            <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter password" />

            <div style={{display:'flex', gap:10, marginTop:12, justifyContent:'flex-end'}}>
              <button type="button" className="ghost" onClick={() => onClose && onClose()}>Cancel</button>
              <button className="primary" type="submit">Log in</button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // non-modal full page login
  return (
    <div className="center-screen">
      <div className="card form-card">
        <h2>Welcome back</h2>
        <p className="muted">Log in to manage your DSA practice</p>
        <form onSubmit={submit} className="form">
          <input value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" />
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" />
          <button className="primary" style={{marginTop:8}}>Sign in</button>
        </form>
      </div>
    </div>
  );
}
