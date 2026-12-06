
import { useState } from "react";
import {
  Users,
  FolderKanban,
  ClipboardList,
  CheckCircle2,
  Clock3,
  CircleAlert,
  ArrowUpRight,
  MoreHorizontal,
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import StatCard from "../components/Statcard";

const stats = [
  {
    title: "Total Employees",
    value: "48",
    icon: Users,
    color: "bg-blue-50 text-blue-600",
    description: "Registered team members",
  },
  {
    title: "Active Projects",
    value: "12",
    icon: FolderKanban,
    color: "bg-violet-50 text-violet-600",
    description: "Currently running projects",
  },
  {
    title: "Total Tasks",
    value: "156",
    icon: ClipboardList,
    color: "bg-amber-50 text-amber-600",
    description: "Tasks across all projects",
  },
  {
    title: "Completed Tasks",
    value: "89",
    icon: CheckCircle2,
    color: "bg-emerald-50 text-emerald-600",
    description: "Successfully completed",
  },
];

const tasks = [
  {
    name: "Website Redesign",
    employee: "Rahul Sharma",
    priority: "High",
    status: "In Progress",
    date: "Dec 08, 2026",
  },
  {
    name: "Mobile App Testing",
    employee: "Priya Patel",
    priority: "Medium",
    status: "In Review",
    date: "Dec 10, 2026",
  },
  {
    name: "Database Optimization",
    employee: "Amit Verma",
    priority: "Low",
    status: "Completed",
    date: "Dec 12, 2026",
  },
  {
    name: "API Integration",
    employee: "Neha Singh",
    priority: "High",
    status: "To Do",
    date: "Dec 06, 2026",
  },
];

function AdminDashboard() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50">

      <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />

      <div className="lg:ml-64">
        <Header setIsOpen={setIsOpen} />

        <main className="p-5 sm:p-8">

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                Overview
              </h2>
              <p className="text-slate-500 mt-1">
                Here's what's happening with your team today.
              </p>
            </div>

            <div className="text-sm text-slate-500 bg-white border border-slate-200 rounded-lg px-4 py-2">
              December 2026
            </div>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {stats.map((item) => (
              <StatCard key={item.title} {...item} />
            ))}
          </div>

          {/* Task Summary */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-8">

            <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-bold text-lg text-slate-900">
                    Recent Tasks
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    Latest assigned tasks and their progress
                  </p>
                </div>

                <button className="text-indigo-600 text-sm font-semibold">
                  View all
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left min-w-[650px]">
                  <thead>
                    <tr className="text-xs uppercase text-slate-400 border-b border-slate-100">
                      <th className="py-3 font-semibold">Task</th>
                      <th className="py-3 font-semibold">Assigned To</th>
                      <th className="py-3 font-semibold">Priority</th>
                      <th className="py-3 font-semibold">Status</th>
                      <th className="py-3 font-semibold">Due Date</th>
                    </tr>
                  </thead>

                  <tbody>
                    {tasks.map((task) => (
                      <tr key={task.name} className="border-b border-slate-50">
                        <td className="py-4 text-sm font-semibold text-slate-800">
                          {task.name}
                        </td>

                        <td className="py-4 text-sm text-slate-500">
                          {task.employee}
                        </td>

                        <td className="py-4">
                          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                            task.priority === "High"
                              ? "bg-red-50 text-red-600"
                              : task.priority === "Medium"
                              ? "bg-amber-50 text-amber-600"
                              : "bg-blue-50 text-blue-600"
                          }`}>
                            {task.priority}
                          </span>
                        </td>

                        <td className="py-4">
                          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                            task.status === "Completed"
                              ? "bg-emerald-50 text-emerald-600"
                              : task.status === "In Progress"
                              ? "bg-blue-50 text-blue-600"
                              : task.status === "In Review"
                              ? "bg-violet-50 text-violet-600"
                              : "bg-slate-100 text-slate-600"
                          }`}>
                            {task.status}
                          </span>
                        </td>

                        <td className="py-4 text-sm text-slate-500">
                          {task.date}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Task Progress */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h3 className="font-bold text-lg text-slate-900">
                Task Progress
              </h3>

              <p className="text-sm text-slate-500 mt-1">
                Current task distribution
              </p>

              <div className="mt-7 space-y-6">
                {[
                  { name: "Completed", count: 89, percent: 57, color: "bg-emerald-500" },
                  { name: "In Progress", count: 32, percent: 21, color: "bg-blue-500" },
                  { name: "In Review", count: 20, percent: 13, color: "bg-violet-500" },
                  { name: "To Do", count: 15, percent: 9, color: "bg-amber-500" },
                ].map((item) => (
                  <div key={item.name}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-600">{item.name}</span>
                      <span className="font-semibold text-slate-800">
                        {item.count}
                      </span>
                    </div>

                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${item.color} rounded-full`}
                        style={{ width: `${item.percent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-4 bg-indigo-50 rounded-xl">
                <div className="flex items-center gap-2 text-indigo-700">
                  <CircleAlert size={19} />
                  <span className="font-semibold text-sm">
                    Pending Attention
                  </span>
                </div>

                <p className="text-xs text-indigo-600 mt-2">
                  15 tasks are waiting to be started.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-lg text-slate-900">
                  Upcoming Deadlines
                </h3>
                <Clock3 className="text-indigo-600" size={21} />
              </div>

              <div className="mt-5 space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      API Integration
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      Assigned to Neha Singh
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-red-600">
                    Dec 06
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      Website Redesign
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      Assigned to Rahul Sharma
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-amber-600">
                    Dec 08
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-indigo-600 to-violet-600 rounded-2xl p-6 text-white flex items-center justify-between">
              <div>
                <p className="text-indigo-100 text-sm">
                  Keep your team on track
                </p>

                <h3 className="text-xl font-bold mt-2">
                  Manage your projects
                </h3>

                <p className="text-indigo-100 text-sm mt-2">
                  Stay organized and monitor progress.
                </p>

                <button className="mt-5 bg-white text-indigo-700 px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2">
                  Explore Projects
                  <ArrowUpRight size={17} />
                </button>
              </div>

              <MoreHorizontal size={35} className="text-indigo-200" />
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;
