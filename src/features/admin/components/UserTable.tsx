// features/admin/components/UsersTable.tsx
import { useState } from "react";
import { useUsers } from "../hooks/useUsers";
import { FiSearch, FiFilter, FiSun, FiMoon } from "react-icons/fi";
import { GoPlus } from "react-icons/go";
import { useDarkMode } from "../../../app/context/DarkModeProvider";

export const UsersTable = () => {
  const { users } = useUsers();
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const { darkMode, toggleDarkMode } = useDarkMode();
  const filteredUsers = users.filter((user) => {
    const matchesSearch = user.name
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesRole = roleFilter === "All" || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const roleStyles = (role: string) => {
    switch (role) {
      case "Manager":
        return "text-blue-700 dark:text-blue-300 bg-blue-100 dark:bg-blue-800 px-2 py-1 rounded-full text-xs font-medium";
      case "Employee":
        return "text-gray-800 dark:text-gray-200 bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded-full text-xs font-medium";
      case "Administrator":
        return "text-green-700 dark:text-green-300 bg-green-100 dark:bg-green-800 px-2 py-1 rounded-full text-xs font-medium";
      default:
        return "text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded-full text-xs font-medium";
    }
  };

  const statusStyles = (status: string) => {
    switch (status) {
      case "Active":
        return "text-white dark:text-gray-900 bg-green-500 dark:bg-green-600 px-2 py-1 rounded-[9px] text-xs font-medium";
      case "Pending":
        return "text-orange-700 dark:text-orange-300 bg-orange-100 dark:bg-orange-700 px-2 py-1 rounded-full text-xs font-medium";
      default:
        return "text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded-full text-xs font-medium";
    }
  };

  return (
    <div className="flex flex-col w-full p-4">
      <div className="flex flex-wrap  items-center mb-3 gap-3">
        <div className="flex w-full items-center justify-between border-b border-gray-200 dark:border-gray-700 mb-4 py-2">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Staff
          </h1>

          <div className="flex gap-5">
            <button
              onClick={toggleDarkMode}
              className="flex items-center cursor-pointer justify-center bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-100 p-2 rounded-[9px] hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            >
              {darkMode ? <FiSun size={18} /> : <FiMoon size={18} />}
            </button>

            <button className="flex bg-red-500 hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-500 items-center gap-2 text-white px-2 py-1 rounded-[9px]">
              <GoPlus /> Add member
            </button>
          </div>
        </div>
        <div className="flex gap-6">
          {/* Search */}
          <div className="relative flex-1 max-w-sm">
            <FiSearch className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400 dark:text-gray-300" />
            <input
              type="text"
              placeholder="Search users..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-blue-400 dark:bg-gray-800 dark:text-gray-100"
            />
          </div>

          {/* Filter */}
          <div className="flex items-center gap-2">
            <FiFilter className="text-gray-500 dark:text-gray-300" />
            <span className="text-gray-700 dark:text-gray-200 font-medium">
              Filter:
            </span>
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 dark:bg-gray-800 dark:text-gray-100"
            >
              <option value="All">All Roles</option>
              <option value="Administrator">Administrator</option>
              <option value="Manager">Manager</option>
              <option value="Employee">Employee</option>
            </select>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto scroll-y rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm bg-white dark:bg-gray-900 p-4">
        {/* Table */}
        <div className="rounded-lg border border-gray-200 dark:border-gray-700">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-800">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-200">
                  Users
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-200">
                  Role
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-200">
                  Position
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-200">
                  Status
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-200">
                  Test Score
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-200">
                  Hired
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {filteredUsers.map((user) => (
                <tr
                  key={user.id}
                  className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  <td className="px-4 flex flex-col py-3">
                    <p className="text-black dark:text-gray-100 font-bold">
                      {user.name}
                    </p>
                    <p className="dark:text-gray-200">{user.phone}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span className={roleStyles(user.role)}>{user.role}</span>
                  </td>
                  <td className="px-4 py-3 dark:text-gray-200">
                    {user.position}
                  </td>
                  <td className="px-4 py-3">
                    <span className={statusStyles(user.status)}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 dark:text-gray-200">
                    {user.testScore}%
                  </td>
                  <td className="px-4 py-3 dark:text-gray-200">{user.hired}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
