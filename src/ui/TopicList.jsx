import React from 'react';

export default function TopicList({ topics = {}, onSelect = ()=>{} }){
  const entries = Object.entries(topics);
  return (
    <div className="topic-list card">
      <h3>Topics</h3>
      {entries.length === 0 && <div className="muted">No topics yet</div>}
      <ul>
        <li onClick={()=>onSelect('All')}><strong>All</strong></li>
        {entries.map(([name, stats])=> (
          <li key={name} onClick={()=>onSelect(`Topic:${name}`)}>
            <div className="tname">{name}</div>
            <div className="tmeta">{stats.solved}/{stats.count} solved</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
