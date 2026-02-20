// import React from "react";

// export default function Home(){

//   return (
//     <div className="hero">
//       <h1 className="hero-title">
//          <span>SolveSphere-Dsa Tracker</span> 
//       </h1>

//       <p className="hero-sub">
//         Track your problems • Measure progress • Become interview-ready
//       </p>
//       {/* <h2 className="css-typing">
//   <span>Track your problems</span>
  
//   <span>Measure your progress</span>
//   <span>Become interview-ready</span>
//    </h2> */}

       
//       {/* <button 
//         className="primary hero-btn"
//         onClick={() => window.scrollTo({ top: 600, behavior: "smooth" })}
//       >
//         Start Solving 🚀
//       </button> */}
//     </div>
//   );
// }
// src/pages/Home.jsx
import React, { useState } from "react";
import Login from "./Login";

export default function Home(){
  const [openLogin, setOpenLogin] = useState(false);

  return (
    <section className="hero hero-page home-gradient">

      <div className="hero-inner">

        <h1 className="hero-title">SolveSphere</h1>

        <h2 className="css-typing-loop">
          <span>Track your problems | </span>
          <span>Measure your progress | </span>
          <span>Become interview-ready </span>
        </h2>

        {/* ONLY Login button on home */}
        <button className="primary hero-btn" onClick={() => setOpenLogin(true)}>
          Login
        </button>

      </div>

      {openLogin && <Login modal={true} onClose={() => setOpenLogin(false)} />}
    </section>
  );
}
