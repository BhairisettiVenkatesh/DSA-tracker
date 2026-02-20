import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../store/AppContext';
import Login from '../pages/Login';

export default function TopBar() {
  const { state, dispatch } = useApp();
  const user = state.user;
  const nav = useNavigate();
  const location = useLocation();

  // If we are on the home page `/`, DO NOT show navbar
  const onHomePage = location.pathname === "/";

  const [showStats, setShowStats] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  const statsRef = useRef(null);

  /* Logout */
  const logout = () => {
    dispatch({ type: "LOGOUT" });
    nav("/");
  };

  /* Search handler */
  const onSearch = (e) => {
    dispatch({ type: "SET_QUERY", payload: e.target.value });
  };

  /* Compute progress stats */
  const computeStats = () => {
    const solved = state.problems.filter(p => p.solved);
    const easy = solved.filter(p => p.difficulty === "Easy").length;
    const medium = solved.filter(p => p.difficulty === "Medium").length;
    const hard = solved.filter(p => p.difficulty === "Hard").length;

    return { total: solved.length, easy, medium, hard };
  };

  const stats = computeStats();

  /* Close stats dropdown if clicked outside */
  useEffect(() => {
    function handleClickOutside(e) {
      if (statsRef.current && !statsRef.current.contains(e.target)) {
        setShowStats(false);
      }
    }

    if (showStats) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showStats]);

  /* Do not render navbar on Home page */
  if (onHomePage) return null;

  return (
    <header className="topbar">
      {/* Logo */}
      <div className="logo">
        Solve<span className="accent">Sphere</span>
      </div>

      {/* Middle section */}
      <div className="topbar-center">
        <nav className="nav">
          <Link to="/dashboard" className="home">
            <span className="dot" /> Home
          </Link>
          <Link to="/topics" className="topics">
            <span className="dot" /> Topics
          </Link>
        </nav>

        <div className="search">
          <input
            value={state.query}
            onChange={onSearch}
            placeholder="Search problems..."
          />
        </div>
      </div>

      {/* Right side: user */}
      <div className="user-area" style={{ position: "relative" }}>
        {!user && (
          <>
            <button className="ghost" onClick={() => setShowLoginModal(true)}>
              Login
            </button>

            {showLoginModal && (
              <Login modal={true} onClose={() => setShowLoginModal(false)} />
            )}
          </>
        )}

        {user && (
          <>
            <button
              className="user-name-btn"
              onClick={() => setShowStats(!showStats)}
            >
              {user.name}
            </button>

            {/* Profile stats dropdown */}
            {showStats && (
              <div className="profile-stats-card card" ref={statsRef}>
                <div className="ps-head">
                  <div className="ps-title">Progress — {user.name}</div>
                  <div className="ps-total">
                    Solved: <strong>{stats.total}</strong>
                  </div>
                </div>

                <div className="ps-body">
                  <div className="ps-row">
                    <div className="ps-dot easy" />
                    <div className="ps-label">Easy</div>
                    <div className="ps-value">{stats.easy}</div>
                  </div>

                  <div className="ps-row">
                    <div className="ps-dot medium" />
                    <div className="ps-label">Medium</div>
                    <div className="ps-value">{stats.medium}</div>
                  </div>

                  <div className="ps-row">
                    <div className="ps-dot hard" />
                    <div className="ps-label">Hard</div>
                    <div className="ps-value">{stats.hard}</div>
                  </div>
                </div>

                <div className="ps-actions">
                  <button
                    className="primary"
                    onClick={() => {
                      setShowStats(false);
                      nav("/dashboard");
                    }}
                  >
                    Dashboard
                  </button>

                  <button className="ghost" onClick={logout}>
                    Logout
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </header>
  );
}
