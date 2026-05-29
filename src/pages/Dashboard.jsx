import { useState } from "react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Home from "./Home";
import Employees from "./Employees";

function Dashboard() {
  const [activePage, setActivePage] = useState("home");
  const [media, setMedia] = useState("");

  return (
    <div className="dashboard">
      <Header />

      <div className="dashboard-body">
        <Sidebar activePage={activePage} setActivePage={setActivePage} />

        <main className="main-content">
          {activePage === "home" && <Home media={media} setMedia={setMedia} />}
          {activePage === "employees" && <Employees media={media} />}
        </main>
      </div>
    </div>
  );
}

export default Dashboard;