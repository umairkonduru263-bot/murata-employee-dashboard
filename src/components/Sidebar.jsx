function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="sidebar">
      <button
        className={activePage === "home" ? "active" : ""}
        onClick={() => setActivePage("home")}
      >
        Home
      </button>

      <button
        className={activePage === "employees" ? "active" : ""}
        onClick={() => setActivePage("employees")}
      >
        Employees
      </button>
    </aside>
  );
}

export default Sidebar;