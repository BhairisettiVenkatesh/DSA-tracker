// src/pages/Dashboard.jsx
import React, { useState, useMemo } from 'react';
import { useApp } from '../store/AppContext';
import AddCard from '../ui/AddCard';
import TopicList from '../ui/TopicList';
import ProblemList from '../ui/ProblemList';
import StatCircle from '../ui/StatCircle';

export default function Dashboard(){
  const { state } = useApp();
  const [filter, setFilter] = useState('All');

  // compute counts
  const stats = useMemo(() => {
    const total = state.problems.length;
    const easy = state.problems.filter(p => p.difficulty === 'Easy').length;
    const medium = state.problems.filter(p => p.difficulty === 'Medium').length;
    const hard = state.problems.filter(p => p.difficulty === 'Hard').length;
    const solved = state.problems.filter(p => p.solved).length;
    return { total, easy, medium, hard, solved };
  }, [state.problems]);

  return (
    <div className="dashboard">
      <div className="dashboard-left">
        <AddCard />
        <TopicList topics={state.topics} onSelect={setFilter} />
      </div>

      <div className="dashboard-right">
        <div className="header-row" style={{ alignItems: 'flex-end' }}>
          <div>
            <h2 style={{ margin: 0 }}>Problems</h2>
            <div className="small muted">Total: {stats.total} • Solved: {stats.solved}</div>
          </div>

          <div className="filters">
            <label style={{ marginRight: 8 }}>Filter:</label>
            <select value={filter} onChange={e=>setFilter(e.target.value)}>
              <option>All</option>
              <option>Easy</option>
              <option>Medium</option>
              <option>Hard</option>
            </select>
          </div>
        </div>

        {/* Stat circles row */}
        <div className="stat-circles card" style={{ display: 'flex', gap: 18, alignItems: 'center', padding: 16 }}>
          <StatCircle label="Easy" count={stats.easy} total={stats.total} color="#059669" />
          <StatCircle label="Medium" count={stats.medium} total={stats.total} color="#b96f00" />
          <StatCircle label="Hard" count={stats.hard} total={stats.total} color="#b30723" />
          <div style={{ marginLeft: 'auto', minWidth: 160 }}>
            <div style={{ fontWeight: 800, fontSize: 14 }}>Overview</div>
            <div className="muted small" style={{ marginTop: 6 }}>
              Solved: <strong>{stats.solved}</strong> / {stats.total} problems — use the table to manage your list.
            </div>
          </div>
        </div>

        <ProblemList filter={filter} topicFilter={filter.startsWith('Topic:') ? filter.replace('Topic:','') : null} />
      </div>
    </div>
  );
}
