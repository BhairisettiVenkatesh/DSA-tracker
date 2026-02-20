import React from 'react';
import { useApp } from '../store/AppContext';
import TopicCard from '../ui/TopicCard';

export default function Topics(){
  const { state } = useApp();
  const topics = Object.entries(state.topics);

  return (
    <div className="page">
      <h1>Topics</h1>
      <div className="topic-grid">
        {topics.length === 0 && <div className="muted">No topics yet — add problems to create topics.</div>}
        {topics.map(([name, stats])=> <TopicCard key={name} name={name} stats={stats} />)}
      </div>
    </div>
  );
}
