
import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import {
  FolderKanban,
  Plus,
  Search,
  CalendarDays,
  Users,
  Pencil,
  Trash2,
  X,
} from "lucide-react";

const initialProjects = [
  {
    id: 1,
    name: "Employee Management System",
    description: "Developing an employee and task management platform.",
    startDate: "2026-12-01",
    endDate: "2026-12-25",
    status: "In Progress",
    team: ["Sakshi", "Rahul"],
  },
  {
    id: 2,
    name: "Website Redesign",
    description: "Redesigning the company website with a modern UI.",
    startDate: "2026-11-20",
    endDate: "2026-12-20",
    status: "Not Started",
    team: ["Priya", "Amit"],
  },
  {
    id: 3,
    name: "CRM Development",
    description: "Building a customer relationship management system.",
    startDate: "2026-11-01",
    endDate: "2026-12-10",
    status: "Completed",
    team: ["Neha", "Rahul"],
  },
];

const emptyForm = {
  name: "",
  description: "",
  startDate: "",
  endDate: "",
  status: "Not Started",
  team: "",
};

function Projects() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [projects, setProjects] = useState(initialProjects);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.name.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      filter === "All" || project.status === filter;

    return matchesSearch && matchesStatus;
  });

  const openAddModal = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEditModal = (project) => {
    setEditingId(project.id);
    setForm({
      ...project,
      team: project.team.join(", "),
    });
    setShowModal(true);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim()) {
      alert("Please enter project name.");
      return;
    }

    if (
      form.startDate &&
      form.endDate &&
      form.endDate < form.startDate
    ) {
      alert("End date cannot be before start date.");
      return;
    }

    const projectData = {
      ...form,
      team: form.team
        .split(",")
        .map((member) => member.trim())
        .filter(Boolean),
    };

    if (editingId) {
      setProjects((prev) =>
        prev.map((project) =>
          project.id === editingId
            ? { ...projectData, id: editingId }
            : project
        )
      );
    } else {
      setProjects((prev) => [
        ...prev,
        { ...projectData, id: Date.now() },
      ]);
    }

    setShowModal(false);
    setForm(emptyForm);
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (confirmed) {
      setProjects((prev) =>
        prev.filter((project) => project.id !== id)
      );
    }
  };

  const statusColors = {
    "In Progress": "bg-blue-100 text-blue-700",
    "Not Started": "bg-gray-100 text-gray-700",
    Completed: "bg-green-100 text-green-700",
    "On Hold": "bg-orange-100 text-orange-700",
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
                Projects
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                Manage projects and assign team members.
              </p>
            </div>

            <button
              onClick={openAddModal}
              className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl font-medium"
            >
              <Plus size={18} />
              New Project
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <div className="bg-white p-5 rounded-2xl border border-slate-200">
              <FolderKanban className="text-indigo-600 mb-3" />
              <p className="text-sm text-slate-500">Total Projects</p>
              <h2 className="text-2xl font-bold text-slate-800">
                {projects.length}
              </h2>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200">
              <CalendarDays className="text-blue-600 mb-3" />
              <p className="text-sm text-slate-500">In Progress</p>
              <h2 className="text-2xl font-bold text-slate-800">
                {projects.filter(p => p.status === "In Progress").length}
              </h2>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200">
              <Users className="text-green-600 mb-3" />
              <p className="text-sm text-slate-500">Completed</p>
              <h2 className="text-2xl font-bold text-slate-800">
                {projects.filter(p => p.status === "Completed").length}
              </h2>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-4 mb-6 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search projects..."
                className="w-full border border-slate-200 rounded-xl pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-indigo-200"
              />
            </div>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="border border-slate-200 rounded-xl px-4 py-3 outline-none"
            >
              <option value="All">All Status</option>
              <option value="Not Started">Not Started</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="On Hold">On Hold</option>
            </select>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-md transition"
              >
                <div className="flex justify-between gap-3">
                  <div className="flex gap-3">
                    <div className="bg-indigo-50 text-indigo-600 p-3 rounded-xl h-fit">
                      <FolderKanban size={22} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-800">
                        {project.name}
                      </h3>
                      <span
                        className={`inline-block mt-2 text-xs font-medium px-3 py-1 rounded-full ${statusColors[project.status]}`}
                      >
                        {project.status}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-1">
                    <button
                      onClick={() => openEditModal(project)}
                      className="p-2 text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg"
                      title="Edit project"
                    >
                      <Pencil size={17} />
                    </button>
                    <button
                      onClick={() => handleDelete(project.id)}
                      className="p-2 text-slate-500 hover:bg-red-50 hover:text-red-600 rounded-lg"
                      title="Delete project"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </div>

                <p className="text-sm text-slate-500 mt-4 min-h-10">
                  {project.description || "No description provided."}
                </p>

                <div className="flex flex-wrap gap-5 mt-5 text-sm text-slate-500">
                  <span className="flex items-center gap-2">
                    <CalendarDays size={16} />
                    {project.startDate || "Not set"} – {project.endDate || "Not set"}
                  </span>
                  <span className="flex items-center gap-2">
                    <Users size={16} />
                    {project.team.length} Members
                  </span>
                </div>

                <div className="border-t border-slate-100 mt-5 pt-4">
                  <p className="text-xs text-slate-400 mb-2">
                    TEAM MEMBERS
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.team.length > 0 ? (
                      project.team.map((member, index) => (
                        <span
                          key={index}
                          className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs"
                        >
                          {member}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-slate-400">
                        No members assigned
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
              <FolderKanban className="mx-auto text-slate-300 mb-3" size={35} />
              <h3 className="font-semibold text-slate-700">
                No projects found
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                Try changing your search or filter.
              </p>
            </div>
          )}
        </main>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-xl rounded-2xl shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-lg font-bold text-slate-800">
                {editingId ? "Edit Project" : "Create New Project"}
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="p-2 hover:bg-slate-100 rounded-lg"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Project Name *
                </label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter project name"
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-200"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Describe this project"
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-200"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Start Date
                  </label>
                  <input
                    type="date"
                    name="startDate"
                    value={form.startDate}
                    onChange={handleChange}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    End Date
                  </label>
                  <input
                    type="date"
                    name="endDate"
                    value={form.endDate}
                    onChange={handleChange}
                    min={form.startDate || undefined}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Status
                </label>
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3"
                >
                  <option>Not Started</option>
                  <option>In Progress</option>
                  <option>Completed</option>
                  <option>On Hold</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Team Members
                </label>
                <input
                  name="team"
                  value={form.team}
                  onChange={handleChange}
                  placeholder="Example: Sakshi, Rahul, Priya"
                  className="w-full border border-slate-200 rounded-xl px-4 py-3"
                />
                <p className="text-xs text-slate-400 mt-1">
                  Enter member names separated by commas.
                </p>
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-5 py-3 rounded-xl border border-slate-200 text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium"
                >
                  {editingId ? "Save Changes" : "Create Project"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Projects;
