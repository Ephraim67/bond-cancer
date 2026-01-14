import React from "react";
import { NavLink } from "react-router-dom";
import ellipse from "../../Assets/Ellipse 31.png";
import { FaUsers, FaCalendarAlt, FaUniversalAccess } from "react-icons/fa";
import { MdLogout } from "react-icons/md";
import { CgProfile } from "react-icons/cg";
import { LuLayoutDashboard } from "react-icons/lu";
import { IoHeadsetOutline } from "react-icons/io5";
import { LuCircleFadingPlus } from "react-icons/lu";
import logo from "../../Assets/logs.png";
import { HiBadgeCheck } from "react-icons/hi";
import { RiArrowRightSLine } from "react-icons/ri";


import "../Dashboard.css";

const Sidebar = () => {
  const menuItems = [
    { icon: <LuLayoutDashboard />, label: "Dashboard", to: "/dashboard" },
    { icon: <FaUsers />, label: "Community", to: "/community" },
    { icon: <FaCalendarAlt />, label: "Event", to: "/event" },
    { icon: <LuCircleFadingPlus />, label: "Stories", to: "/stories" },
    { icon: <FaUniversalAccess />, label: "Accessibility", to: "/accessibility" },
  ];

  const otherItems = [
    { icon: <IoHeadsetOutline />, label: "Support", to: "/support" },
    { icon: <CgProfile />, label: "Profile", to: "/dashboardprofile" },
    { icon: <MdLogout />, label: "Logout", to: "/logout" },
  ];

  return (
    <div className="sidebar-comp">
      <aside className="sidebar">

        <div className="sidebar-section">
          <div className="logo-section">
            <img src={logo} alt="Logo" />
          </div>
        </div>

        <div className="sidebar-section">
          <h3 className="sidebar-title">MAIN</h3>
          <ul className="menu-list">
            {menuItems.map((item, index) => (
              <li key={index}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `menu-item ${isActive ? "active" : ""}`
                  }
                >
                  <span className="menu-icon">{item.icon}</span>
                  <span className="menu-label">{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="sidebar-section">
          <h3 className="sidebar-title">OTHERS</h3>
          <ul className="menu-list">
            {otherItems.map((item, index) => (
              <li key={index}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `menu-item ${isActive ? "active" : ""}`
                  }
                >
                  <span className="menu-icon">{item.icon}</span>
                  <span className="menu-label">{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="sidebar-footer">
          <div className="user-card">
            <img src={ellipse} alt="Moni Roy" className="user-avatar" />
            <div className="user-details">
              <span className="user-name">Moni Roy <span><HiBadgeCheck/></span></span>
              <span className="user-email">moniroy@gmail.com</span>
            </div>

            <i>
              <RiArrowRightSLine />
            </i>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default Sidebar;
