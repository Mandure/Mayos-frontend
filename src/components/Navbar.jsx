import { useContext, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";
import "../styles/Navbar.css";

export default function Navbar({ theme, setTheme }) {
  const { user, logout } = useContext(AuthContext);
  const { cart } = useContext(CartContext);
  const location = useLocation();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [q, setQ] = useState("");

  const authRoutes = ["/login", "/register", "/otp-verify", "/forgot-password"];
  const isAuthPage = authRoutes.includes(location.pathname);
  const DEFAULT_AVATAR = "https://cdn-icons-png.flaticon.com/512/921/921071.png";

  
  const handleSearch = () => {
    if (!q.trim()) return;
    navigate(`/products?q=${q}`);
    setMenuOpen(false);
  };

  return (
    <header className={`navbar ${theme === "dark" ? "dark" : ""}`}>

      <div className="nav-inner">
      
        {/* LOGO */}
<Link to="/" className="nav-logo">
  <img
    src="https://res.cloudinary.com/dxlmd2jix/image/upload/v1767625512/MayosNavbar_uobmpp.png"
    alt="Mayos Kids"
    className="nav-logo-img"
  />
</Link>


        {/* SEARCH */}
        {!isAuthPage && (
          <div className="nav-center">
            <div className="search-box">
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search cute outfits..."
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              />
              <button className="search-btn" onClick={handleSearch}>🔎</button>
            </div>
          </div>
        )}

        {/* RIGHT */}
        <div className="nav-right">
          <NavLink to="/products" className="nav-link">Products</NavLink>
          <NavLink to="/orders" className="nav-link">Orders</NavLink>

          <Link to="/cart" className="cart-link">
            🛒
            {cart.length > 0 && (
              <span className="cart-bubble">{cart.length}</span>
            )}
          </Link>

          {!user && (
            <Link to="/login">
              <button className="login-btn">Login</button>
            </Link>
          )}
            
          {user && (
            <div className="profile-wrapper">
              <img
                src={`${user?.profilePic || DEFAULT_AVATAR}?t=${Date.now()}`}
  className="avatar"
  alt="profile"
                onClick={() => setProfileOpen(!profileOpen)}
              />

              <div className={`profile-dropdown ${profileOpen ? "show" : ""}`}>
                <Link to="/profile" onClick={() => setProfileOpen(false)}>My Profile</Link>
                <Link to="/orders" onClick={() => setProfileOpen(false)}>Orders</Link>
                 <Link to="/about" onClick={() => setProfileOpen(false)}>About</Link>
                <button onClick={() => { logout(); setProfileOpen(false); }}>
                  Logout
                </button>
              </div>
            </div>
          )}

          <button className="theme-btn" onClick={() => setTheme(p => p === "dark" ? "light" : "dark")}>
            {theme === "dark" ? "☀️" : "🌙"}
          </button>

          <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            ☰
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="mobile-menu">
          {!isAuthPage && (
            <div className="mobile-search">
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search..."
              />
              <button className="search-btn" onClick={handleSearch}>🔎</button>
            </div>
          )}

          <NavLink to="/" onClick={() => setMenuOpen(false)}>Home</NavLink>
          <NavLink to="/products" onClick={() => setMenuOpen(false)}>Products</NavLink>
          <NavLink to="/orders" onClick={() => setMenuOpen(false)}>Orders</NavLink>
          <NavLink to="/about" onClick={() => setMenuOpen(false)}>About</NavLink> {/* Added */}
          <NavLink to="/contact" onClick={() => setMenuOpen(false)}>Contact</NavLink> {/* Added */}

          {!user ? (
            <NavLink to="/login" onClick={() => setMenuOpen(false)}>Login</NavLink>
          ) : (
            <>
              <NavLink to="/profile" onClick={() => setMenuOpen(false)}>Profile</NavLink>
              <button onClick={() => { logout(); setMenuOpen(false); }}>Logout</button>
            </>
          )}
        </div>
      )}
    </header>
  );
}
