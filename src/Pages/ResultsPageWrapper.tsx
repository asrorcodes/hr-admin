import { Sidebar } from "../features/admin/components";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useMemo } from "react";
import { useResultsApi } from "../features/admin/hooks/useResultsApi";
import type { DateFilter } from "../types/results.types";

// Helper function to format group labels based on dateFilter
const formatGroupLabel = (group: string | null, dateFilter: DateFilter): string => {
  if (!group) return "N/A";
  
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  
  if (dateFilter === "TODAY") {
    // Format: "2026-01-26" -> "Jan 26" or "January 26"
    try {
      const date = new Date(group);
      if (!isNaN(date.getTime())) {
        const month = monthNames[date.getMonth()];
        const day = date.getDate();
        return `${month} ${day}`;
      }
    } catch {
      // If parsing fails, return as is
    }
    return group;
  } else if (dateFilter === "LAST_MONTH") {
    // Format: "JANUARY" -> "January" (capitalize first letter, lowercase rest)
    const lowerGroup = group.toLowerCase();
    return lowerGroup.charAt(0).toUpperCase() + lowerGroup.slice(1);
  } else if (dateFilter === "LAST_WEEK") {
    // Return day name as is (MONDAY, TUESDAY, etc.)
    return group;
  } else if (dateFilter === "HALF_YEAR" || dateFilter === "YEAR") {
    // Format: "2025-08" -> "August"
    const [, month] = group.split("-");
    const monthNum = parseInt(month);
    return monthNames[monthNum - 1] || group;
  }
  return group;
};

// Helper function to group user answers by month
const groupByMonth = (answers: any[]) => {
  const monthMap = new Map<string, number>();
  
  answers.forEach((answer) => {
    if (answer.endDate) {
      const date = new Date(answer.endDate);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
      monthMap.set(monthKey, (monthMap.get(monthKey) || 0) + 1);
    }
  });
  
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  
  return Array.from(monthMap.entries())
    .map(([monthKey, count]) => {
      const [, month] = monthKey.split("-");
      const monthNum = parseInt(month);
      return {
        month: monthNames[monthNum - 1] || monthKey,
        value: count,
      };
    })
    .sort((a, b) => {
      // Sort by month name order
      return monthNames.indexOf(a.month) - monthNames.indexOf(b.month);
    });
};

export const ResultsPageWrapper = () => {
  // Get formId from localStorage (set by Sidebar when Results section is clicked)
  const testId = localStorage.getItem("formId") || "";
  
  const {
    data,
    loading,
    error,
    userAnswersData,
    userAnswersLoading,
    userAnswersError,
    dateFilter,
    setDateFilter,
  } = useResultsApi();

  // Transform API data for charts
  const scoreHistoryData = useMemo(() => {
    if (!data?.filterResponse || data.filterResponse.length === 0) {
      return [];
    }
    
    return data.filterResponse.map((item) => ({
      month: formatGroupLabel(item.group, dateFilter),
      passed: item.passedUsersCount,
      failed: item.failedUsersCount,
    }));
  }, [data, dateFilter]);

  // Transform user answers data for "Total residents history" chart
  const residentsHistoryData = useMemo(() => {
    if (!userAnswersData?.list || userAnswersData.list.length === 0) {
      return [];
    }
    
    return groupByMonth(userAnswersData.list);
  }, [userAnswersData]);

  const totals = useMemo(() => {
    if (!data?.filterResponse) {
      return { totalResidents: 0, totalPassed: 0, totalFailed: 0 };
    }
    
    const totalPassed = data.filterResponse.reduce(
      (sum, item) => sum + item.passedUsersCount,
      0
    );
    const totalFailed = data.filterResponse.reduce(
      (sum, item) => sum + item.failedUsersCount,
      0
    );
    const totalResidents = totalPassed + totalFailed;
    
    return { totalResidents, totalPassed, totalFailed };
  }, [data]);

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value as DateFilter;
    setDateFilter(value);
  };

  return (
    <div className="flex h-screen bg-[#f5f5f7] relative overflow-hidden">
      <Sidebar />

      <div className="flex-1 overflow-hidden overflow-y-auto p-6 space-y-6">
        

        {/* Summary stats */}
        <Card className="flex items-center justify-between px-8 py-6">
          <div className="flex items-center gap-10 text-sm text-gray-600">
            <div className="flex items-baseline gap-4">
              <span>Total residents:</span>
              <span className="text-3xl font-semibold text-gray-900">
                {totals.totalResidents.toLocaleString()}
              </span>
            </div>
            <div className="h-6 w-px bg-gray-200" />
            <div className="flex items-baseline gap-4">
              <span>Passed:</span>
              <span className="text-3xl font-semibold text-gray-900">
                {totals.totalPassed.toLocaleString()}
              </span>
            </div>
            <div className="h-6 w-px bg-gray-200" />
            <div className="flex items-baseline gap-4">
              <span>Failed:</span>
              <span className="text-3xl font-semibold text-gray-900">
                {totals.totalFailed.toLocaleString()}
              </span>
            </div>
          </div>

        </Card>

        {/* Charts row */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Total residents history */}
          <Card>
            <CardHeader className="items-center justify-between">
              <div>
                <CardTitle>Total residents history</CardTitle>
                <p className="mt-1 text-xs text-gray-500">
                  January - June 2025
                </p>
              </div>
            </CardHeader>
            <CardContent>
              {!testId ? (
                <div className="h-[260px] flex items-center justify-center">
                  <p className="text-gray-500">Please select a test from the sidebar</p>
                </div>
              ) : userAnswersLoading ? (
                <div className="h-[260px] flex items-center justify-center">
                  <p className="text-gray-500">Loading...</p>
                </div>
              ) : userAnswersError ? (
                <div className="h-[260px] flex items-center justify-center">
                  <p className="text-red-500">{userAnswersError}</p>
                </div>
              ) : residentsHistoryData.length === 0 ? (
                <div className="h-[260px] flex items-center justify-center">
                  <p className="text-gray-500">No data available</p>
                </div>
              ) : (
                <div className="h-[260px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={residentsHistoryData}
                      layout="vertical"
                      margin={{ left: 80, right: 16, top: 8, bottom: 8 }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        horizontal={false}
                        stroke="#e5e7eb"
                      />
                      <XAxis
                        type="number"
                        tickLine={false}
                        axisLine={false}
                        tick={{ fontSize: 12, fill: "#9ca3af" }}
                      />
                      <YAxis
                        dataKey="month"
                        type="category"
                        tickLine={false}
                        axisLine={false}
                        width={70}
                        tick={{ fontSize: 12, fill: "#4b5563" }}
                      />
                      <Tooltip
                        cursor={{ fill: "rgba(148, 163, 184, 0.12)" }}
                        contentStyle={{
                          borderRadius: 12,
                          borderColor: "#e5e7eb",
                          boxShadow:
                            "0 10px 15px -3px rgba(15,23,42,0.1),0 4px 6px -4px rgba(15,23,42,0.1)",
                        }}
                      />
                      <Bar
                        dataKey="value"
                        fill="#f97373"
                        radius={[0, 999, 999, 0]}
                        barSize={22}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Residents score history */}
          <Card>
            <CardHeader className="items-center justify-between">
              <div>
                <CardTitle>Residents score history</CardTitle>
                <p className="mt-1 text-xs text-gray-500">
                  {dateFilter === "HALF_YEAR" ? "January - July 2025" : 
                   dateFilter === "YEAR" ? "Full year 2025" :
                   dateFilter === "LAST_WEEK" ? "Last 7 days" :
                   dateFilter === "LAST_MONTH" ? "Last month" : "Today"}
                </p>
              </div>
              <select
                value={dateFilter}
                onChange={handleFilterChange}
                className="rounded-full border border-gray-200 bg-white px-3 py-1 text-xs text-gray-700 shadow-sm"
              >
                <option value="TODAY">Today</option>
                <option value="LAST_WEEK">Last Week</option>
                <option value="LAST_MONTH">Last Month</option>
                <option value="HALF_YEAR">Half-year</option>
                <option value="YEAR">Year</option>
              </select>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 pb-4 text-xs text-gray-500">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-rose-300" />
                  <span>Passed</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-green-400" />
                  <span>Failed</span>
                </div>
              </div>
              {!testId ? (
                <div className="h-[260px] flex items-center justify-center">
                  <p className="text-gray-500">Please select a test from the sidebar</p>
                </div>
              ) : loading ? (
                <div className="h-[260px] flex items-center justify-center">
                  <p className="text-gray-500">Loading...</p>
                </div>
              ) : error ? (
                <div className="h-[260px] flex items-center justify-center">
                  <p className="text-red-500">{error}</p>
                </div>
              ) : scoreHistoryData.length === 0 ? (
                <div className="h-[260px] flex items-center justify-center">
                  <p className="text-gray-500">No data available</p>
                </div>
              ) : (
                <div className="h-[260px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={scoreHistoryData}
                      margin={{ left: 8, right: 8, top: 8, bottom: 8 }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                        stroke="#e5e7eb"
                      />
                      <XAxis
                        dataKey="month"
                        tickLine={false}
                        axisLine={false}
                        tick={{ fontSize: 12, fill: "#9ca3af" }}
                      />
                      <YAxis
                        tickLine={false}
                        axisLine={false}
                        tick={{ fontSize: 12, fill: "#9ca3af" }}
                      />
                      <Tooltip
                        cursor={{ fill: "rgba(148, 163, 184, 0.12)" }}
                        contentStyle={{
                          borderRadius: 12,
                          borderColor: "#e5e7eb",
                          boxShadow:
                            "0 10px 15px -3px rgba(15,23,42,0.1),0 4px 6px -4px rgba(15,23,42,0.1)",
                        }}
                      />
                      <Bar
                        dataKey="passed"
                        fill="#fecaca"
                        radius={[6, 6, 0, 0]}
                        barSize={22}
                      />
                      <Bar
                        dataKey="failed"
                        fill="#4ade80"
                        radius={[6, 6, 0, 0]}
                        barSize={22}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
