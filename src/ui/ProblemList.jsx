import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import ProblemModal from './ProblemModal';

export default function ProblemList({ filter='All', topicFilter=null }){
  const { state, dispatch } = useApp();
  const [tagFilter, setTagFilter] = useState(null);
  const [openProblem, setOpenProblem] = useState(null);

  let problems = state.problems.slice();

  const q = (state.query || '').trim().toLowerCase();
  if(q) problems = problems.filter(p => p.title.toLowerCase().includes(q));

  if(topicFilter) problems = problems.filter(p => p.topic === topicFilter);
  if(filter === 'Easy') problems = problems.filter(p=>p.difficulty === 'Easy');
  if(filter === 'Medium') problems = problems.filter(p=>p.difficulty === 'Medium');
  if(filter === 'Hard') problems = problems.filter(p=>p.difficulty === 'Hard');
  if(tagFilter) problems = problems.filter(p => (p.tags || []).includes(tagFilter));

  if(problems.length === 0) return <div className="card muted">No problems found</div>;

  return (
    <>
      <div className="card problem-list">
        {tagFilter && (
          <div className="tag-filter-row">
            <span>Filtering tag:</span>
            <button className="chip" onClick={()=>setTagFilter(null)}>{tagFilter} ✕</button>
          </div>
        )}
        <table>
          <thead>
            <tr><th>Title</th><th>Topic</th><th>Tags</th><th>Difficulty</th><th>State</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {problems.map(p=> (
              <tr key={p.id}>
                <td>{p.link ? <a href={p.link} target="_blank" rel="noreferrer">{p.title}</a> : p.title}</td>
                <td>{p.topic}</td>
                <td>
                  {(p.tags || []).slice(0,5).map(t=> <button key={t} className="chip" onClick={()=>setTagFilter(t)}>{t}</button>)}
                </td>
                <td><span className={`badge ${p.difficulty}`}>{p.difficulty}</span></td>
                <td>{p.solved ? <span className="solved">Solved</span> : <span className="unsolved">Pending</span>}</td>
                <td>
                  <button className="ghost small" onClick={()=>dispatch({ type:'TOGGLE_SOLVED', payload: p.id })}>{p.solved ? 'Unsolve' : 'Mark Solved'}</button>
                  <button className="ghost small" onClick={()=>setOpenProblem(p)}>Details</button>
                  <button className="ghost small danger" onClick={()=>dispatch({ type:'DELETE_PROBLEM', payload: p.id })}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {openProblem && <ProblemModal problem={openProblem} onClose={()=>setOpenProblem(null)} onSave={(updates)=>{ dispatch({ type:'UPDATE_PROBLEM', payload: { id: openProblem.id, updates } }); setOpenProblem(null); }} />}
    </>
  );
}
