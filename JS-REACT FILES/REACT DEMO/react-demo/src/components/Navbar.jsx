function Navbar({ totalMembers, onlineCount }) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="navbar-brand">
          <span className="brand-mark" aria-hidden="true">
            TD
          </span>
          <div>
            <h1 className="navbar-title">Team Directory</h1>
            <p className="navbar-subtitle">React State &amp; Component Props Demo</p>
          </div>
        </div>

        <div className="navbar-stats" aria-label="Team status summary">
          <span className="stat-pill stat-online">
            <span className="status-dot dot-online" aria-hidden="true" />
            Online: <strong>{onlineCount}</strong>
          </span>
          <span className="stat-pill">
            Total Members: <strong>{totalMembers}</strong>
          </span>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
