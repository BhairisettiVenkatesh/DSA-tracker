import React, { createContext, useReducer, useContext, useEffect } from 'react';

const storageKey = 'dsa_vite_v1';

const sampleProblems = [
  { id: 'p1', title: 'Two Sum', link: 'https://leetcode.com/problems/two-sum', topic: 'Array', difficulty: 'Easy', solved: true, tags: ['two-pointers','hashmap'], notes: 'Store complements in a hashmap to solve in O(n).', code: '// JS example\nconst twoSum = (nums, target) => { const map = {}; for(let i=0;i<nums.length;i++){ const c = target - nums[i]; if(map[c] !== undefined) return [map[c], i]; map[nums[i]] = i; } }' },
  { id: 'p2', title: 'Longest Substring Without Repeating Characters', link: 'https://leetcode.com/problems/longest-substring-without-repeating-characters', topic: 'String', difficulty: 'Medium', solved: false, tags: ['sliding-window'], notes: '', code: '' },
];

const initialState = {
  user: null,
  problems: [], // will be loaded or seeded
  topics: {},
  badges: [],
  query: ''
};

function load(){
  try{
    const raw = localStorage.getItem(storageKey);
    return raw ? JSON.parse(raw) : { ...initialState, problems: sampleProblems, topics: recomputeTopics(sampleProblems), badges: computeBadges(sampleProblems) };
  }catch(e){
    return { ...initialState, problems: sampleProblems, topics: recomputeTopics(sampleProblems), badges: computeBadges(sampleProblems) };
  }
}
function save(state){
  try{ localStorage.setItem(storageKey, JSON.stringify(state)); }catch(e){}
}

function recomputeTopics(problems){
  const topics = {};
  for(const p of problems){
    if(!topics[p.topic]) topics[p.topic] = { count:0, solved:0 };
    topics[p.topic].count += 1;
    if(p.solved) topics[p.topic].solved += 1;
  }
  return topics;
}

function computeBadges(problems){
  const solvedCount = problems.filter(p=>p.solved).length;
  const badges = [];
  if(solvedCount >= 10) badges.push('10+ solved');
  if(solvedCount >= 25) badges.push('25+ solved');
  if(solvedCount >= 50) badges.push('50+ solved');
  const uniqueTopics = new Set(problems.map(p=>p.topic)).size;
  if(uniqueTopics >= 5) badges.push('Multi-topic');
  return badges;
}

function reducer(state, action){
  switch(action.type){
    case 'LOGIN':
      return { ...state, user: { name: action.payload } };
    case 'LOGOUT':
      return { ...state, user: null };
    case 'ADD_PROBLEM': {
      const problems = [ action.payload, ...state.problems ];
      const topics = recomputeTopics(problems);
      const badges = computeBadges(problems);
      return { ...state, problems, topics, badges };
    }
    case 'UPDATE_PROBLEM': {
      const problems = state.problems.map(p => p.id === action.payload.id ? { ...p, ...action.payload.updates } : p);
      const topics = recomputeTopics(problems);
      const badges = computeBadges(problems);
      return { ...state, problems, topics, badges };
    }
    case 'TOGGLE_SOLVED': {
      const problems = state.problems.map(p => p.id === action.payload ? { ...p, solved: !p.solved } : p);
      const topics = recomputeTopics(problems);
      const badges = computeBadges(problems);
      return { ...state, problems, topics, badges };
    }
    case 'DELETE_PROBLEM': {
      const problems = state.problems.filter(p => p.id !== action.payload);
      const topics = recomputeTopics(problems);
      const badges = computeBadges(problems);
      return { ...state, problems, topics, badges };
    }
    case 'IMPORT': {
      const problems = action.payload;
      const topics = recomputeTopics(problems);
      const badges = computeBadges(problems);
      return { ...state, problems, topics, badges };
    }
    case 'SET_QUERY': {
      return { ...state, query: action.payload };
    }
    default:
      return state;
  }
}

const Context = createContext();

export function AppProvider({ children }){
  const [state, dispatch] = useReducer(reducer, load());

  useEffect(()=> save(state), [state]);

  return <Context.Provider value={{ state, dispatch }}>{children}</Context.Provider>;
}

export const useApp = () => useContext(Context);
