import { BrowserRouter as Router, Routes, Route, Link, NavLink } from 'react-router-dom';
import Home from './pages/Home';
import Team from './pages/Team';
import Contact from './pages/Contact';
import Login from './pages/Login';

function App() {
  return (
    <Router>
      <div className="nav-aku sticky-top shadow-sm">
        <div className="d-flex flex-column flex-md-row align-items-center p-3 px-md-4 bg-dark border-bottom justify-content-between">
          <h5 className="my-0 mr-md-auto font-weight-bold text-primary">PinjamBuku</h5>
          <nav className="my-2 my-md-0 mr-md-3 d-flex gap-3">
            <NavLink className={({ isActive }) => isActive ? "nav-link-custom active" : "nav-link-custom"} to="/">Home</NavLink>
            <NavLink className={({ isActive }) => isActive ? "nav-link-custom active" : "nav-link-custom"} to="/team">Team</NavLink>
            <NavLink className={({ isActive }) => isActive ? "nav-link-custom active" : "nav-link-custom"} to="/contact">Contact</NavLink>
          </nav>
          <Link className="btn btn-primary rounded-pill px-4 transition-btn" to="/login">Login</Link>
        </div>
      </div>

      <div className="page-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/team" element={<Team />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;