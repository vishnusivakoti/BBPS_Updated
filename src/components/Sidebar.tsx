import React from "react";
import { useNavigate } from "react-router-dom";
import { FaHome, FaExchangeAlt, FaHeadset, FaSignOutAlt, FaTicketAlt } from "react-icons/fa";
import { removeToken } from "../services/authService";
import logo from "../assets/logo.png";
import bLogo from "../assets/B mnemonic Reverse SVG.svg";
import "./Sidebar.css";

type MenuItem = {
  name: string;
  icon: React.ReactNode;
  key: string;
};

const menuItems: MenuItem[] = [
  { name: "Dashboard", key: "dashboard", icon: <FaHome /> },
  { name: "PayBills", key: "paybills", icon: <img src={bLogo} alt="PayBills" style={{ width: '20px', height: '20px' }} /> },
  { name: "Transactions", key: "transactions", icon: <FaExchangeAlt /> },
  { name: "Support", key: "support", icon: <FaHeadset /> },
  { name: "Tickets", key: "tickets", icon: <FaTicketAlt /> },
  { name: "Logout", key: "logout", icon: <FaSignOutAlt /> },
];

interface SidebarProps {
  active: string;
}

const Sidebar: React.FC<SidebarProps> = ({ active }) => {
  const navigate = useNavigate();

  const handleClick = (key: string) => {
    if (key === "logout") {
      removeToken();
      navigate("/");
    } else if (key === "support") {
      navigate("/register-complaint");
    } else if (key === "tickets") {
      navigate("/track-complaint");
    } else if (key === "account") {
      navigate("/profile");
    } else {
      navigate(`/${key}`);
    }
  };

  return (
    <div className="sidebar">
      <div className="logo-area">
        <img src={logo} alt="Logo" className="logo-icon" />
        <span className="logo-text">IND1APE</span>
      </div>

      <ul className="menu">
        {menuItems.map((item) => (
          <li
            key={item.key}
            className={`menu-item ${active === item.key ? "active" : ""}`}
            onClick={() => handleClick(item.key)}
          >
            <span className="icon">{item.icon}</span>
            <span className="label">{item.name}</span>
          </li>
        ))}
      </ul>

      <div className="bottom-account" onClick={() => handleClick("account")}>
        <span className="icon">👤</span>
        <span className="label">Account</span>
      </div>
    </div>
  );
};

export default Sidebar;
