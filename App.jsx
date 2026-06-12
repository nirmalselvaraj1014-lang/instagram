// import React from "react";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Sidebar from "./Sidebar";

// import Home from "./pages/Home";
// import Search from "./pages/Search";
// import Upload from "./pages/Upload";
// import Messages from "./pages/Messages";
// import Profile from "./pages/Profile";
// import Reels from "./pages/Reels";
// import"./App.css";

// function App() {
//   return (
//     <BrowserRouter>
//       <div className="app-layout">

//         {/* LEFT SIDEBAR (Instagram style) */}
//         <Sidebar />

//         {/* RIGHT CONTENT AREA */}
//         <div className="app-content">

//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/search" element={<Search />} />
//             <Route path="/upload" element={<Upload />} />
//             <Route path="/messages" element={<Messages />} />
//             <Route path="/profile" element={<Profile />} />
//             <Route path="/reels" element={<Reels />} />
//           </Routes>

//         </div>

//       </div>
//     </BrowserRouter>
//   );
// }

// export default App;
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar"
import Home from "./pages/Home";
import Search from "./pages/Search";
import Upload from "./pages/Upload";
import Messages from "./pages/Messages";
import Profile from "./pages/Profile";
import Reels from "./pages/Reels";

import BottomNav from "./components/BottomNav";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app">

        {/* MAIN CONTENT */}
        <div className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<Search />} />
            <Route path="/reels" element={<Reels />} />
            <Route path="/upload" element={<Upload />} />
            <Route path="/messages" element={<Messages />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </div>

        {/* ONLY BOTTOM NAV */}
        <BottomNav />

      </div>
    </BrowserRouter>
  );
}

export default App;