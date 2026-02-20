import React, { useState } from 'react';

export default function ProblemModal({ problem, onClose, onSave }){
  const [form, setForm] = useState({
    title: problem.title || '',
    topic: problem.topic || '',
    link: problem.link || '',
    difficulty: problem.difficulty || 'Easy',
    notes: problem.notes || '',
    code: problem.code || '',
    tags: (problem.tags || []).join(', ')
  });

  const submit = (e) => {
    e.preventDefault();
    const updates = {
      title: form.title,
      topic: form.topic,
      link: form.link,
      difficulty: form.difficulty,
      notes: form.notes,
      code: form.code,
      tags: form.tags ? form.tags.split(',').map(t=>t.trim()).filter(Boolean) : []
    };
    onSave(updates);
  };

  return (
    <div className="modal">
      <div className="modal-card">
        <div className="modal-head">
          <h3>Edit Problem</h3>
          <button className="ghost" onClick={onClose}>Close</button>
        </div>
        <form onSubmit={submit} className="form-col">
          <label>Title</label>
          <input value={form.title} onChange={e=>setForm({...form, title:e.target.value})} />
          <label>Topic</label>
          <input value={form.topic} onChange={e=>setForm({...form, topic:e.target.value})} />
          <label>Tags (comma separated)</label>
          <input value={form.tags} onChange={e=>setForm({...form, tags:e.target.value})} />
          <label>Notes (approach)</label>
          <textarea value={form.notes} onChange={e=>setForm({...form, notes:e.target.value})} rows={4} />
          <label>Code (short snippet)</label>
          <textarea value={form.code} onChange={e=>setForm({...form, code:e.target.value})} rows={6} />
          <div className="row" style={{marginTop:12}}>
            <button className="primary" type="submit">Save</button>
            <button type="button" className="ghost" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}
