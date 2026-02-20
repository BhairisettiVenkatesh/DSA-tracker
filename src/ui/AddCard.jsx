import React, { useState } from 'react';
import { useApp } from '../store/AppContext';

export default function AddCard(){
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title:'', link:'', topic:'', difficulty:'Easy', tags:'', notes:'', code:'' });
  const { dispatch } = useApp();

  const openForm = ()=> setOpen(true);
  const closeForm = ()=> { setOpen(false); setForm({ title:'', link:'', topic:'', difficulty:'Easy', tags:'', notes:'', code:'' }); };

  const submit = (e)=>{
    e.preventDefault();
    if(!form.title.trim()) return alert('Please add a problem title');
    const payload = {
      ...form,
      id: Date.now().toString(),
      solved: false,
      tags: form.tags ? form.tags.split(',').map(t => t.trim()).filter(Boolean) : []
    };
    if(!payload.topic.trim()) payload.topic = 'Misc';
    dispatch({ type:'ADD_PROBLEM', payload });
    closeForm();
  };

  return (
    <div className="add-card card">
      {!open ? (
        <>
          <h3>Track a new problem</h3>
          <p className="muted small">Add problems and they will be grouped under topics automatically.</p>
          <div className="row">
            <button className="primary" onClick={openForm}>Add Problem</button>
            <button className="ghost" onClick={()=>{ setForm({ title:'Two Sum', topic:'Array', link:'https://leetcode.com', difficulty:'Easy', tags:'hashmap,two-pointers', notes:'Store complements', code:'// code' }); openForm(); }}>Quick Add</button>
          </div>
        </>
      ) : (
        <form onSubmit={submit} className="form-col">
          <label>Title</label>
          <input value={form.title} onChange={e=>setForm({...form, title:e.target.value})} />
          <label>Topic</label>
          <input value={form.topic} onChange={e=>setForm({...form, topic:e.target.value})} placeholder="e.g. Array" />
          <label>Tags (comma separated)</label>
          <input value={form.tags} onChange={e=>setForm({...form, tags:e.target.value})} placeholder="e.g. two-pointers,hashmap" />
          <label>Link (optional)</label>
          <input value={form.link} onChange={e=>setForm({...form, link:e.target.value})} />
          <label>Difficulty</label>
          <select value={form.difficulty} onChange={e=>setForm({...form, difficulty:e.target.value})}>
            <option>Easy</option><option>Medium</option><option>Hard</option>
          </select>
          <label>Notes (brief approach)</label>
          <textarea value={form.notes} onChange={e=>setForm({...form, notes:e.target.value})} rows={3} />
          <label>Code (short snippet)</label>
          <textarea value={form.code} onChange={e=>setForm({...form, code:e.target.value})} rows={4} />
          <div className="row">
            <button className="primary" type="submit">Save</button>
            <button type="button" className="ghost" onClick={closeForm}>Cancel</button>
          </div>
        </form>
      )}
    </div>
  );
}
