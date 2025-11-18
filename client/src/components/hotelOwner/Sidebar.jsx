import React from "react";
import { assets } from "../../assets/assets";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const sidebarLinks = [
    { name: "Dashboard", path: "/owner", icon: assets.dashboardIcon },
    { name: "Add Room", path: "/owner/add-room", icon: assets.addIcon },
    { name: "List Room", path: "/owner/list-room", icon: assets.listIcon },
  ];

  return (
    <div className="h-full w-20 md:w-56 bg-white border-r border-gray-200 shadow-sm flex flex-col py-6">
      {/* Sidebar Header (Logo or Title) */}
      <div className="mb-6 text-center">
        <h1 className="text-lg font-semibold text-blue-700 hidden md:block">
          Owner Panel
        </h1>
        <img
          src={assets.logoIcon}
          alt="Logo"
          className="w-10 h-10 mx-auto md:hidden"
        />
      </div>

      {/* Sidebar Links */}
      <div className="flex flex-col gap-1">
        {sidebarLinks.map((item, index) => (
          <NavLink
            to={item.path}
            key={index}
            end
            className={({ isActive }) =>
              `flex items-center gap-3 py-3 px-5 rounded-xl mx-2 text-sm font-medium transition-all duration-300 ${
                isActive
                  ? "bg-blue-100 text-blue-700 shadow-inner"
                  : "text-gray-600 hover:bg-gray-100 hover:text-blue-600"
              }`
            }
          >
            <img
              src={item.icon}
              alt={item.name}
              className="w-6 h-6 opacity-80"
            />
            <span className="hidden md:inline">{item.name}</span>
          </NavLink>
        ))}
      </div>

      {/* Footer (Optional) */}
      <div className="mt-auto px-4 py-3 text-xs text-gray-400 text-center border-t border-gray-100">
        © 2025 MyHotel
      </div>
    </div>
  );
};

export default Sidebar;
