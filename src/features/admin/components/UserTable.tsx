// features/admin/components/UsersTable.tsx
import { useState, useEffect } from "react";
import { useUsersApi } from "../hooks/useUsersApi";
import { FiSearch, FiChevronDown, FiChevronUp } from "react-icons/fi";
import { GoPlus } from "react-icons/go";
import { AddHRModal } from "../../../components/AddHRModal";

import type { SortField, SortDirection } from "../../../types/common.types";

export const UsersTable = () => {
  const { users, loading, error, totalPages: apiTotalPages, fetchUsers } = useUsersApi();
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState<SortField>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const itemsPerPage = 10;

  useEffect(() => {
    fetchUsers(currentPage - 1, itemsPerPage);
  }, [currentPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    fetchUsers(page - 1, itemsPerPage);
  };

  const filteredUsers = users.filter((user) => {
    const matchesSearch = 
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.phone.includes(search);
    const matchesRole = roleFilter === "All" || user.role === roleFilter;
    const matchesStatus = statusFilter === "All" || user.status === statusFilter;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const sortedUsers = [...filteredUsers].sort((a, b) => {
    if (!sortField) return 0;
    
    let aValue: any = a[sortField];
    let bValue: any = b[sortField];
    
    if (sortField === "name") {
      aValue = a.name.toLowerCase();
      bValue = b.name.toLowerCase();
    } else if (sortField === "hired") {
      aValue = a.hired ? new Date(a.hired) : new Date(0);
      bValue = b.hired ? new Date(b.hired) : new Date(0);
    }
    
    if (aValue < bValue) return sortDirection === "asc" ? -1 : 1;
    if (aValue > bValue) return sortDirection === "asc" ? 1 : -1;
    return 0;
  });

  // Use API pagination instead of client-side pagination
  const totalPages = apiTotalPages;
  const paginatedUsers = sortedUsers;

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const roleStyles = (role: string) => {
    switch (role) {
      case "Manager":
        return "text-blue-700 bg-blue-100 px-2 py-1 rounded-full text-xs font-medium";
      case "Employee":
        return "text-gray-800 bg-gray-200 px-2 py-1 rounded-full text-xs font-medium";
      case "HR Admin":
        return "text-red-700 bg-red-100 px-2 py-1 rounded-full text-xs font-medium";
      default:
        return "text-gray-600 bg-gray-100 px-2 py-1 rounded-full text-xs font-medium";
    }
  };

  const statusStyles = (status: string) => {
    switch (status) {
      case "Active":
        return "text-white bg-green-500 px-2 py-1 rounded-[9px] text-xs font-medium";
      case "Pending":
        return "text-orange-700 bg-orange-100 px-2 py-1 rounded-full text-xs font-medium";
      case "Fired":
        return "text-white bg-red-500 px-2 py-1 rounded-full text-xs font-medium";
      default:
        return "text-gray-600 bg-gray-100 px-2 py-1 rounded-full text-xs font-medium";
    }
  };

  const testStatusStyles = (testStatus: string) => {
    switch (testStatus) {
      case "Passed":
        return "text-green-700 bg-green-100 px-2 py-1 rounded-full text-xs font-medium";
      case "Unassigned":
        return "text-orange-700 bg-orange-100 px-2 py-1 rounded-full text-xs font-medium";
      case "Failed":
        return "text-red-700 bg-red-100 px-2 py-1 rounded-full text-xs font-medium";
      default:
        return "text-gray-600 bg-gray-100 px-2 py-1 rounded-full text-xs font-medium";
    }
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) {
      return <FiChevronDown className="w-4 h-4 text-gray-400" />;
    }
    return sortDirection === "asc" ? (
      <FiChevronUp className="w-4 h-4 text-gray-700" />
    ) : (
      <FiChevronDown className="w-4 h-4 text-gray-700" />
    );
  };

  return (
    <div className="flex flex-col w-full h-full p-4">
      {/* Header */}
      <div className="flex w-full items-center justify-between border-b border-gray-200 mb-3 pb-2 shrink-0">
        <h1 className="text-xl font-bold text-gray-900">Staff</h1>
       
          </div>

      {/* Search and Filters */}
      <div className="flex gap-4 mb-6 items-center justify-between shrink-0">
          {/* Search */}
        <div className="relative flex-1 max-w-md">
          <FiSearch className="absolute top-1/2 left-2.5 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
            placeholder="Search name or phone number"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            className="pl-9 pr-2 py-1.5 text-sm border border-gray-300 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white text-gray-900"
            />
          </div>

        {/* Role Filter */}
       <div className="flex gap-4">
          <div className="flex items-center gap-2">
            <select
              value={roleFilter}
            onChange={(e) => {
              setRoleFilter(e.target.value);
              setCurrentPage(1);
              fetchUsers(0, itemsPerPage);
            }}
            className="px-2 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white text-gray-900"
            >
              <option value="All">All Roles</option>
              <option value="Manager">Manager</option>
              <option value="Employee">Employee</option>
            <option value="HR Admin">HR Admin</option>
            </select>
          </div>

        {/* Status Filter */}
        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setCurrentPage(1);
            fetchUsers(0, itemsPerPage);
          }}
          className="px-2 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white text-gray-900"
        >
          <option value="All">All Status</option>
          <option value="Active">Active</option>
          <option value="Pending">Pending</option>
          <option value="Fired">Fired</option>
        </select>

        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex bg-red-500 hover:bg-red-600 items-center gap-2 text-white px-3 py-1.5 rounded-[9px] text-sm"
        >
          <GoPlus /> Add member
        </button>
        </div>
      </div>

      {/* Table Container */}
      <div className="flex flex-col">
        {/* Table */}
        <div className="rounded-lg border border-gray-200 shadow-sm bg-white">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th 
                  className="px-3 py-2 text-left text-xs font-semibold text-gray-700 cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort("name")}
                >
                  <div className="flex items-center gap-1.5">
                  Users
                    <SortIcon field="name" />
                  </div>
                </th>
                <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700">
                  Role
                </th>
                <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700">
                  Position
                </th>
                <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700">
                  Status
                </th>
                <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700">
                  Test
                </th>
                <th 
                  className="px-3 py-2 text-left text-xs font-semibold text-gray-700 cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort("testScore")}
                >
                  <div className="flex items-center gap-1.5">
                    Test score
                    <SortIcon field="testScore" />
                  </div>
                </th>
                <th 
                  className="px-3 py-2 text-left text-xs font-semibold text-gray-700 cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort("hired")}
                >
                  <div className="flex items-center gap-1.5">
                  Hired
                    <SortIcon field="hired" />
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {paginatedUsers.map((user) => (
                <tr
                  key={user.id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-3 py-2">
                    <div className="flex flex-col">
                      <p className="text-black font-semibold text-sm">{user.name}</p>
                      <p className="text-gray-600 text-xs">{user.phone}</p>
                    </div>
                  </td>
                  <td className="px-3 py-2">
                    <span className={roleStyles(user.role)}>{user.role}</span>
                  </td>
                  <td className="px-3 py-2 text-gray-700 text-sm">{user.position}</td>
                  <td className="px-3 py-2">
                    <span className={statusStyles(user.status)}>{user.status}</span>
                  </td>
                  <td className="px-3 py-2">
                    <span className={testStatusStyles(user.testStatus || "Unassigned")}>
                      {user.testStatus || "Unassigned"}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-gray-700 text-sm">
                    {user.testScore !== null ? `${user.testScore}%` : "-"}
                  </td>
                  <td className="px-3 py-2 text-gray-700 text-sm">{user.hired}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination - Fixed at bottom */}
        <div className="flex items-center justify-center gap-2 mt-3 shrink-0">
          {totalPages > 1 ? (
            <>
              <button
                onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1 || loading}
                className="px-2 py-1 border border-gray-300 rounded-md text-xs text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                &lt; Previous
              </button>
              
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                if (
                  page === 1 ||
                  page === totalPages ||
                  (page >= currentPage - 1 && page <= currentPage + 1)
                ) {
                  return (
                    <button
                      key={page}
                      onClick={() => handlePageChange(page)}
                      disabled={loading}
                      className={`px-2 py-1 rounded-md text-xs ${
                        currentPage === page
                          ? "bg-red-500 text-white"
                          : "border border-gray-300 text-gray-700 hover:bg-gray-50"
                      } disabled:opacity-50`}
                    >
                      {page}
                    </button>
                  );
                } else if (page === currentPage - 2 || page === currentPage + 2) {
                  return <span key={page} className="px-1 text-gray-500 text-xs">...</span>;
                }
                return null;
              })}
              
              <button
                onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages || loading}
                className="px-2 py-1 border border-gray-300 rounded-md text-xs text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next &gt;
              </button>
            </>
          ) : (
            <div className="h-8"></div>
          )}
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="absolute inset-0 bg-white/50 flex items-center justify-center z-10">
          <p className="text-gray-600">Loading...</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
          <p className="text-red-600 text-sm">{error}</p>
        </div>
      )}

      {/* Add Member Modal */}
      <AddHRModal 
        open={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        onSuccess={() => {
          setIsModalOpen(false);
          fetchUsers(currentPage - 1, itemsPerPage);
        }}
      />
    </div>
  );
};
