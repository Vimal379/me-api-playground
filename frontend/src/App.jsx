import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Profile from "./components/Profile";
import Projects from "./components/Projects";
import Work from "./components/Work";
import Search from "./components/Search";

// Admin pages
import ProfileEdit from "./pages/ProfileEdit.jsx";
import AddProject from "./pages/AddProject";
import AddWork from "./pages/AddWork";

import "./styles/header.css";

export default function App() {
  return (
    <Router>
      <div className="container">
        {/* Header */}
        <header className="header">
          <h1>Me-API Playground</h1>

          <nav>
            <Link to="/">Home</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/work">Work</Link>
            <Link to="/admin/profile">Edit Profile</Link>
            <Link to="/admin/project">Add Project</Link>
            <Link to="/admin/work">Add Work</Link>
          </nav>
        </header>

        {/* Routes */}
        <Routes>
          {/* Playground / Home */}
          <Route
            path="/"
            element={
              <>
                <Profile />
                <Search />
                <Projects />
                <Work />
              </>
            }
          />

          {/* Public */}
          <Route path="/projects" element={<Projects />} />
          <Route path="/work" element={<Work />} />

          {/* Admin */}
          <Route path="/admin/profile" element={<ProfileEdit />} />
          <Route path="/admin/project" element={<AddProject />} />
          <Route path="/admin/work" element={<AddWork />} />
        </Routes>
      </div>
    </Router>
  );
}
