
import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import TaskModal from "../components/TaskModel";
import {
  ClipboardList,
  Plus,
  Search,
  CalendarDays,
  User,
  Pencil,
  Trash2,
  Clock,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

const sampleProjects = [
  { id: 1, name: "Employee Management System" },
  { id: 2, name: "Website Redesign" },
  { id: 3, name: "CRM Development" },
];

const sampleEmployees = [
  { id: 1, name: "Sakshi" },
  { id: 2, name: "Rahul" },
  { id: 3, name: "Priya" },
  { id: 4, name: "Amit" },
];

const initialTasks = [
  {
    id: 1,
    title: "Design Login Page",
    description: "Create a responsive login page UI.",
    projectId: 1,
    assignedTo: 1,
    priority: "High",
    status: "In Progress",
    dueDate: "2026-12-12",
  },
  {
    id: 2,
    title: "Develop Dashboard",
    description: "Build the admin dashboard interface.",
    projectId: 1,
    assignedTo: 2,
    priority: "Medium",
    status: "To Do",
    dueDate: "2026-12-15",
  },
  {
    id: 3,
    title: "Update Website Design",
    description: "Improve website layout and responsiveness.",
    projectId: 2,
    assignedTo: 3,
    priority: "Low",
    status: "Completed",
    dueDate: "2026-12-08",
  },
  {
    id: 4,
    title: "Create Database Schema",
    description: "Design database tables and relationships.",
    projectId: 3,
    assignedTo: 4,
    priority: "High",
    status: "In Review",
    dueDate: "2026-12-18",
  },
];

const emptyForm = {
  title: "",
  description: "",
  projectId: "",
  assignedTo: "",
  priority: "Medium",
  status: "To Do",
  dueDate: "",
};

function Tasks() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [tasks, setTasks] = useState(initialTasks);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const getProjectName = (id) =>
    sampleProjects.find((project) => project.id === Number(id))?.name || "Unknown Project";

  const getEmployeeName = (id) =>
    sampleEmployees.find((employee) => employee.id === Number(id))?.name || "Unassigned";

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || task.status === statusFilter;

    const matchesPriority =
      priorityFilter === "All" || task.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  const openAddModal = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEditModal = (task) => {
    setEditingId(task.id);
    setForm({ ...task });
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      form.title.trim() === "" ||
      !form.projectId ||
      !form.assignedTo ||
      !form.dueDate
    ) {
      alert("Please fill all required fields.");
      return;
    }

    const taskData = {
      ...form,
      projectId: Number(form.projectId),
      assignedTo: Number(form.assignedTo),
    };

    if (editingId) {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === editingId
            ? { ...taskData, id: editingId }
            : task
        )
      );
    } else {
      setTasks((prev) => [
        ...prev,
        { ...taskData, id: Date.now() },
      ]);
    }

    setShowModal(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      setTasks((prev) => prev.filter((task) => task.id !== id));
    }
  };

  const updateStatus = (id, newStatus) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, status: newStatus } : task
      )
    );
  };

  const priorityColors = {
    High: "bg-red-100 text-red-700",
    Medium: "bg-amber-100 text-amber-700",
    Low: "bg-green-100 text-green-700",
  };

  const statusColors = {
    "To Do": "bg-slate-100 text-slate-700",
    "In Progress": "bg-blue-100 text-blue-700",
    "In Review": "bg-purple-100 text-purple-700",
    Completed: "bg-green-100 text-green-700",
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />

      <div className="lg:ml-64">
        <Header setIsOpen={setIsSidebarOpen} />

        <main className="p-4 sm:p-6 lg:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl font-bold text-slate-800">
                Task Management
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                Create, assign and track your team's tasks.
              </p>
            </div>

            <button
              onClick={openAddModal}
              className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl font-medium"
            >
              <Plus size={18} />
              Create Task
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-5">
              <ClipboardList className="text-indigo-600 mb-3" />
              <p className="text-sm text-slate-500">Total Tasks</p>
              <h2 className="text-2xl font-bold text-slate-800">{tasks.length}</h2>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5">
              <Clock className="text-blue-600 mb-3" />
              <p className="text-sm text-slate-500">In Progress</p>
              <h2 className="text-2xl font-bold text-slate-800">
                {tasks.filter((task) => task.status === "In Progress").length}
              </h2>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5">
              <CheckCircle2 className="text-green-600 mb-3" />
              <p className="text-sm text-slate-500">Completed</p>
              <h2 className="text-2xl font-bold text-slate-800">
                {tasks.filter((task) => task.status === "Completed").length}
              </h2>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5">
              <AlertCircle className="text-red-600 mb-3" />
              <p className="text-sm text-slate-500">High Priority</p>
              <h2 className="text-2xl font-bold text-slate-800">
                {tasks.filter((task) => task.priority === "High").length}
              </h2>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-4 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search tasks..."
                  className="w-full border border-slate-200 rounded-xl pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-indigo-200"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="border border-slate-200 rounded-xl px-4 py-3"
              >
                <option value="All">All Statuses</option>
                <option>To Do</option>
                <option>In Progress</option>
                <option>In Review</option>
                <option>Completed</option>
              </select>

              <select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
                className="border border-slate-200 rounded-xl px-4 py-3"
              >
                <option value="All">All Priorities</option>
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr className="text-xs uppercase text-slate-500">
                    <th className="px-6 py-4">Task</th>
                    <th className="px-6 py-4">Project</th>
                    <th className="px-6 py-4">Assigned To</th>
                    <th className="px-6 py-4">Priority</th>
                    <th className="px-6 py-4">Due Date</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredTasks.map((task) => (
                    <tr key={task.id} className="hover:bg-slate-50">
                      <td className="px-6 py-4">
                        <p className="font-semibold text-slate-800">
                          {task.title}
                        </p>
                        <p className="text-xs text-slate-400 mt-1">
                          {task.description}
                        </p>
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-600">
                        {getProjectName(task.projectId)}
                      </td>

                      <td className="px-6 py-4">
                        <span className="flex items-center gap-2 text-sm text-slate-600">
                          <User size={15} />
                          {getEmployeeName(task.assignedTo)}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <span className={`text-xs px-3 py-1 rounded-full font-medium ${priorityColors[task.priority]}`}>
                          {task.priority}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-600">
                        <span className="flex items-center gap-2">
                          <CalendarDays size={15} />
                          {task.dueDate}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <select
                          value={task.status}
                          onChange={(e) =>
                            updateStatus(task.id, e.target.value)
                          }
                          className={`text-xs px-3 py-2 rounded-lg border-0 font-medium ${statusColors[task.status]}`}
                        >
                          <option>To Do</option>
                          <option>In Progress</option>
                          <option>In Review</option>
                          <option>Completed</option>
                        </select>
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => openEditModal(task)}
                            className="p-2 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg"
                            title="Edit task"
                          >
                            <Pencil size={16} />
                          </button>

                          <button
                            onClick={() => handleDelete(task.id)}
                            className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg"
                            title="Delete task"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredTasks.length === 0 && (
              <div className="p-12 text-center">
                <ClipboardList className="mx-auto text-slate-300 mb-3" size={35} />
                <h3 className="font-semibold text-slate-700">
                  No tasks found
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  Try changing your search or filters.
                </p>
              </div>
            )}
          </div>
        </main>
      </div>

      <TaskModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSubmit={handleSubmit}
        form={form}
        setForm={setForm}
        projects={sampleProjects}
        employees={sampleEmployees}
        editingId={editingId}
      />
    </div>
  );
}

export default Tasks;
