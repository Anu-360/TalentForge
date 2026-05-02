import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  // ONLY allowed roles
  const role = localStorage.getItem("role");

  const VALID_ROLES = ["Referrer", "Mentor", "HR"];

  // If invalid role → force logout / redirect
  if (!VALID_ROLES.includes(role)) {
    localStorage.clear();
    navigate("/");
    return null;
  }

  const MENU_CONFIG = {
    Referrer: ["Submit Referral", "My Referrals", "Status Tracker"],
    Mentor: ["Assigned Interns", "Project Details", "Approve Start"],
    HR: ["Onboarding", "NDA Management", "Certificates"]
  };

  const [activeMenu, setActiveMenu] = useState("");

  const getMenu = () => MENU_CONFIG[role] || [];

  const renderContent = () => {
    if (!activeMenu) return <p>Select an option from the sidebar</p>;

    switch (activeMenu) {
      // Referrer
      case "Submit Referral":
        return <p>📝 Submit a new referral form.</p>;
      case "My Referrals":
        return <p>📄 View all your referrals.</p>;
      case "Status Tracker":
        return <p>📊 Track referral status updates.</p>;

      // Mentor
      case "Assigned Interns":
        return <p>👨‍💻 View assigned interns.</p>;
      case "Project Details":
        return <p>📁 Manage intern projects.</p>;
      case "Approve Start":
        return <p>✅ Approve intern start process.</p>;

      // HR
      case "Onboarding":
        return <p>🏁 HR onboarding dashboard.</p>;
      case "NDA Management":
        return <p>📜 Manage NDA documents.</p>;
      case "Certificates":
        return <p>🎓 Generate certificates.</p>;

      default:
        return <p>Module not found</p>;
    }
  };

  return (
    <div className="dashboard-container">

      {/* Sidebar */}
      <div className="sidebar">
        <h3>Intern Flow</h3>

        <ul>
          {getMenu().map((item, index) => (
            <li
              key={index}
              className={activeMenu === item ? "active" : ""}
              onClick={() => setActiveMenu(item)}
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Main */}
      <div className="main">

        {/* Topbar */}
        <div className="topbar">
          <span>
            Role: <b>{role}</b>
          </span>

          <button
            onClick={() => {
              localStorage.clear();
              navigate("/");
            }}
          >
            Logout
          </button>
        </div>

        {/* Content */}
        <div className="content">
          <h2>Welcome </h2>
          {renderContent()}
        </div>

      </div>
    </div>
  );
}

export default Dashboard;