// import React from 'react';
// import { Routes, Route, Navigate } from 'react-router-dom';
// import TopBar from './components/TopBar';
// import Dashboard from './pages/DashBoard';
// import Topics from './pages/Topics';
// import { useApp } from './store/AppContext';
// import Home from './pages/Home';

// export default function App(){
//   const { state } = useApp();
//   const user = state.user;

//   return (
//     <div className="app-shell">
//       <TopBar />

//       <main className="main-container">
        
//         {/* Show hero landing ONLY when NOT logged in */}
//         {!user && <Home />}

//         <Routes>
//           <Route
//             path="/dashboard"
//             element={user ? <Dashboard /> : <Navigate to="/" replace />}
//           />

//           <Route
//             path="/topics"
//             element={user ? <Topics /> : <Navigate to="/" replace />}
//           />

//           {/* Home route */}
//           <Route
//             path="/"
//             element={
//               user
//                 ? <Navigate to="/dashboard" replace />
//                 : null /* Home already shown above */
//             }
//           />
//         </Routes>

//       </main>
//     </div>
//   );
// }
import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import TopBar from './components/TopBar';
import Dashboard from './pages/DashBoard';
import Topics from './pages/Topics';
import { useApp } from './store/AppContext';
import Home from './pages/Home';

export default function App(){
  const { state } = useApp();
  const user = state.user;

  const location = useLocation();
  const onHomePage = location.pathname === "/";

  return (
    <div className="app-shell">
      
      {/* 🔥 Do NOT show navbar on the Home page */}
      {!onHomePage && <TopBar />}

      <main className="main-container">

        {/* Show hero only when NOT logged in */}
        {!user && onHomePage && <Home />}

        <Routes>
          <Route
            path="/dashboard"
            element={user ? <Dashboard /> : <Navigate to="/" replace />}
          />

          <Route
            path="/topics"
            element={user ? <Topics /> : <Navigate to="/" replace />}
          />

          {/* Home route */}
          <Route
            path="/"
            element={
              user
                ? <Navigate to="/dashboard" replace />
                : null /* Already handled above */
            }
          />
        </Routes>

      </main>
    </div>
  );
}
