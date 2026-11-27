import { ArrowLeft, ArrowRight, Search, X, Bell, Users } from "lucide-react";

function Topbar({ searchTerm, onSearch }) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          className="nav-button"
          aria-label="Go back"
          onClick={() => window.history.back()}
        >
          <ArrowLeft size={20} />
        </button>

        <button
          className="nav-button"
          aria-label="Go forward"
          onClick={() => window.history.forward()}
        >
          <ArrowRight size={20} />
        </button>

        <div className="search-box">
          <Search size={20} />

          <input
            type="text"
            placeholder="What do you want to play?"
            value={searchTerm}
            onChange={(e) => onSearch(e.target.value)}
          />

          {searchTerm && (
            <button
              className="clear-search"
              aria-label="Clear search"
              onClick={() => onSearch("")}
            >
              <X size={18} />
            </button>
          )}
        </div>
      </div>

      <div className="topbar-right">
        <button className="premium-button">Explore Premium</button>

        <button className="topbar-icon" aria-label="What's new">
          <Bell size={19} />
        </button>

        <button className="topbar-icon" aria-label="Friends">
          <Users size={19} />
        </button>

        <button className="profile-button" aria-label="Profile">
          P
        </button>
      </div>
    </header>
  );
}

export default Topbar;
