function Header() {
  const userName = localStorage.getItem("userName") || "User";

  return (
    <header className="header">
      <div className="logo">Murata</div>

      <div className="user-info">
        <span>{userName}</span>
        <span className="profile-icon">👤</span>
      </div>
    </header>
  );
}

export default Header;