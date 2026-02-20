import React from 'react';

export default function TopicCard({ name, stats }){
  return (
    <div className="topic-card card">
      <div className="tc-head">
        <div className="tc-name">{name}</div>
        <div className="tc-count">{stats.solved}/{stats.count}</div>
      </div>
      <div className="tc-foot muted">{Math.round((stats.solved/stats.count||0)*100)}% solved</div>
    </div>
  );
}
