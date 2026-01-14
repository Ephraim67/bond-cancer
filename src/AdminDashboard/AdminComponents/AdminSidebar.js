import React from "react";
import { NavLink } from "react-router-dom";
import ellipse from "../../Assets/Ellipse 31.png";
import { MdLogout } from "react-icons/md";
import { LuLayoutDashboard } from "react-icons/lu";
import { LuCircleFadingPlus } from "react-icons/lu";
import logo from "../../Assets/logs.png";
import { HiBadgeCheck } from "react-icons/hi";
import { RiArrowRightSLine } from "react-icons/ri";
import { FaRegHeart } from "react-icons/fa";
import { FaPeopleGroup } from "react-icons/fa6";
import { LuMessageSquareMore } from "react-icons/lu";
import { TbReportSearch } from "react-icons/tb";
import { RiServerLine } from "react-icons/ri";
import { FiAlertTriangle } from "react-icons/fi";






const Sidebar = () => {
  const menuItems = [
    { icon: <LuLayoutDashboard />, label: "Overview", to: "/adminhome" },
    { icon: <FaRegHeart />, label: "Patients", to: "/totalpatients" },
    { icon: <FaPeopleGroup />, label: "Volunteers", to: "/total-volunteer" },
    { icon: <LuCircleFadingPlus />, label: "Matches", to: "/totalmatch" },
    { icon: <LuMessageSquareMore />, label: "Messages", to: "/admin-chat" },
    { icon: <TbReportSearch />, label: "Report", to: "/admin-report" },
    { icon: <RiServerLine />, label: "Roles & Privileges", to: "/roles" },
     { icon: <FiAlertTriangle />, label: "Alerts", to: "/alert" },
    
  ];

  const otherItems = [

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
