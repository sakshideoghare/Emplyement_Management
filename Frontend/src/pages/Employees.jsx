
import { useEffect, useMemo, useState } from "react";

import {
  Users,
  UserPlus,
  Search,
  Filter,
  Pencil,
  Power,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import EmployeeModal from "../components/EmployeeModal";
import api from "../services/api";

function Employees() {
  const [isOpen, setIsOpen] = useState(false);

  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);

  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [status, setStatus] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const pageSize = 5;

  // FETCH EMPLOYEES FROM DATABASE
  const fetchEmployees = async () => {
    try {
      setLoading(true);
      setApiError("");

      const response = await api.get("/employees");

      setApiError("");
      setEmployees(response.data.employees || []);
    } catch (error) {
      console.error("Fetch employees error:", error);

      setApiError(
        error.response?.data?.message ||
        "Unable to load employees. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // LOAD EMPLOYEES WHEN PAGE OPENS
  useEffect(() => {
    let ignore = false;

    api
      .get("/employees")
      .then((response) => {
        if (!ignore) {
          setApiError("");
          setEmployees(response.data.employees || []);
        }
      })
      .catch((error) => {
        if (!ignore) {
          console.error("Fetch employees error:", error);
          setApiError(
            error.response?.data?.message ||
            "Unable to load employees. Please try again."
          );
        }
      })
      .finally(() => {
        if (!ignore) {
          setLoading(false);
        }
      });

    return () => {
      ignore = true;
    };
  }, []);

  // SEARCH AND FILTER
  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const matchesSearch =
        employee.fullName.toLowerCase().includes(search.toLowerCase()) ||
        employee.email.toLowerCase().includes(search.toLowerCase());

      const matchesDepartment =
        department === "All" || employee.department === department;

      const matchesStatus =
        status === "All" ||
        (status === "Active" && employee.active) ||
        (status === "Inactive" && !employee.active);

      return matchesSearch && matchesDepartment && matchesStatus;
    });
  }, [employees, search, department, status]);

  // PAGINATION
  const totalPages = Math.max(
    1,
    Math.ceil(filteredEmployees.length / pageSize)
  );

  const paginatedEmployees = filteredEmployees.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  // EMPLOYEE COUNTS
  const activeCount = employees.filter(
    (employee) => employee.active
  ).length;

  // ADD OR UPDATE EMPLOYEE
  const handleSave = async (form) => {
    try {
      setApiError("");

      if (editingEmployee) {
        await api.put(
          `/employees/${editingEmployee.id}`,
          form
        );

        alert("Employee updated successfully.");
      } else {
        await api.post("/employees", form);

        alert("Employee added successfully.");
      }

      setModalOpen(false);
      setEditingEmployee(null);
      setCurrentPage(1);

      await fetchEmployees();
    } catch (error) {
      console.error("Save employee error:", error);

      alert(
        error.response?.data?.message ||
        "Unable to save employee. Please try again."
      );
    }
  };

  // OPEN EDIT MODAL
  const handleEdit = (employee) => {
    setEditingEmployee(employee);
    setModalOpen(true);
  };

  // ACTIVATE OR DEACTIVATE EMPLOYEE
  const handleToggleStatus = async (employee) => {
    const action = employee.active ? "deactivate" : "activate";

    const confirmed = window.confirm(
      `Are you sure you want to ${action} ${employee.fullName}?`
    );

    if (!confirmed) {
      return;
    }

    try {
      setApiError("");

      await api.patch(
        `/employees/${employee.id}/status`,
        {
          active: !employee.active,
        }
      );

      await fetchEmployees();
    } catch (error) {
      console.error("Employee status error:", error);

      alert(
        error.response?.data?.message ||
        "Unable to update employee status."
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">

      <Sidebar
        isOpen={isOpen}
        setIsOpen={setIsOpen}
      />

      <div className="lg:ml-64">

        <Header setIsOpen={setIsOpen} />

        <main className="p-5 sm:p-8">

          {/* PAGE HEADER */}
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-7">

            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                Employee Management
              </h2>

              <p className="text-slate-500 mt-1">
                Manage your team members and employee information.
              </p>
            </div>

            <button
              onClick={() => {
                setEditingEmployee(null);
                setModalOpen(true);
              }}
              className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl font-semibold shadow-sm"
            >
              <UserPlus size={19} />
              Add Employee
            </button>

          </div>

          {/* API ERROR */}
          {apiError && (
            <div className="mb-5 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 flex flex-col sm:flex-row justify-between gap-3">
              <p className="text-sm">{apiError}</p>

              <button
                onClick={fetchEmployees}
                className="text-sm font-semibold underline"
              >
                Try Again
              </button>
            </div>
          )}

          {/* SUMMARY CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-7">

            <div className="bg-white p-5 rounded-2xl border border-slate-200">
              <Users className="text-indigo-600" size={23} />

              <p className="text-sm text-slate-500 mt-3">
                Total Employees
              </p>

              <h3 className="text-3xl font-bold mt-1">
                {employees.length}
              </h3>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200">
              <UserPlus className="text-emerald-600" size={23} />

              <p className="text-sm text-slate-500 mt-3">
                Active Employees
              </p>

              <h3 className="text-3xl font-bold mt-1">
                {activeCount}
              </h3>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200">
              <Power className="text-amber-600" size={23} />

              <p className="text-sm text-slate-500 mt-3">
                Inactive Employees
              </p>

              <h3 className="text-3xl font-bold mt-1">
                {employees.length - activeCount}
              </h3>
            </div>

          </div>

          {/* EMPLOYEE TABLE */}
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">

            {/* SEARCH AND FILTERS */}
            <div className="p-5 sm:p-6 border-b border-slate-100">

              <h3 className="font-bold text-lg text-slate-900">
                All Employees
              </h3>

              <p className="text-sm text-slate-500 mt-1">
                View, search and manage your employees.
              </p>

              <div className="flex flex-col md:flex-row gap-3 mt-5">

                {/* SEARCH */}
                <div className="relative flex-1">

                  <Search
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    size={19}
                  />

                  <input
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setCurrentPage(1);
                    }}
                    placeholder="Search by name or email..."
                    className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
                  />

                </div>

                {/* DEPARTMENT FILTER */}
                <select
                  value={department}
                  onChange={(e) => {
                    setDepartment(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none bg-white"
                >
                  <option value="All">All Departments</option>

                  {[
                    "Engineering",
                    "Design",
                    "Marketing",
                    "Human Resources",
                    "Finance",
                    "Sales",
                  ].map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}

                </select>

                {/* STATUS FILTER */}
                <select
                  value={status}
                  onChange={(e) => {
                    setStatus(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none bg-white"
                >
                  <option value="All">All Status</option>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>

              </div>
            </div>

            {/* TABLE */}
            <div className="overflow-x-auto">

              <table className="w-full text-left min-w-[850px]">

                <thead className="bg-slate-50">

                  <tr className="text-xs uppercase tracking-wider text-slate-500">
                    <th className="px-6 py-4">Employee</th>
                    <th className="px-6 py-4">Department</th>
                    <th className="px-6 py-4">Designation</th>
                    <th className="px-6 py-4">Joining Date</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Actions</th>
                  </tr>

                </thead>

                <tbody className="divide-y divide-slate-100">

                  {/* LOADING */}
                  {loading && (
                    <tr>
                      <td
                        colSpan="6"
                        className="text-center py-12 text-slate-500"
                      >
                        Loading employees...
                      </td>
                    </tr>
                  )}

                  {/* EMPLOYEE ROWS */}
                  {!loading && paginatedEmployees.map((employee) => (

                    <tr
                      key={employee.id}
                      className="hover:bg-slate-50"
                    >

                      <td className="px-6 py-4">

                        <div className="flex items-center gap-3">

                          <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
                            {employee.fullName.charAt(0)}
                          </div>

                          <div>

                            <p className="font-semibold text-sm text-slate-800">
                              {employee.fullName}
                            </p>

                            <p className="text-xs text-slate-500">
                              {employee.email}
                            </p>

                          </div>

                        </div>

                      </td>

                      <td className="px-6 py-4 text-sm text-slate-600">
                        {employee.department}
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-600">
                        {employee.designation}
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-600">
                        {employee.joiningDate}
                      </td>

                      <td className="px-6 py-4">

                        <span
                          className={`text-xs font-semibold px-3 py-1.5 rounded-full ${
                            employee.active
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-red-50 text-red-600"
                          }`}
                        >
                          {employee.active ? "Active" : "Inactive"}
                        </span>

                      </td>

                      <td className="px-6 py-4">

                        <div className="flex items-center gap-3">

                          <button
                            onClick={() => handleEdit(employee)}
                            title="Edit employee"
                            className="text-indigo-600 hover:text-indigo-800"
                          >
                            <Pencil size={18} />
                          </button>

                          <button
                            onClick={() => handleToggleStatus(employee)}
                            title={
                              employee.active
                                ? "Deactivate"
                                : "Activate"
                            }
                            className={
                              employee.active
                                ? "text-red-500"
                                : "text-emerald-600"
                            }
                          >
                            <Power size={19} />
                          </button>

                        </div>

                      </td>

                    </tr>

                  ))}

                  {/* EMPTY STATE */}
                  {!loading && paginatedEmployees.length === 0 && (

                    <tr>
                      <td
                        colSpan="6"
                        className="text-center py-12 text-slate-500"
                      >
                        <Filter
                          className="mx-auto mb-3 text-slate-300"
                          size={30}
                        />

                        {apiError
                          ? "Unable to display employees."
                          : "No employees found. Try changing your search or filters."}
                      </td>
                    </tr>

                  )}

                </tbody>

              </table>

            </div>

            {/* PAGINATION */}
            <div className="p-5 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">

              <p className="text-sm text-slate-500">

                Showing{" "}

                {filteredEmployees.length === 0
                  ? 0
                  : (currentPage - 1) * pageSize + 1}

                {" "}to{" "}

                {Math.min(
                  currentPage * pageSize,
                  filteredEmployees.length
                )}

                {" "}of {filteredEmployees.length} employees

              </p>

              <div className="flex items-center gap-2">

                <button
                  disabled={currentPage === 1}
                  onClick={() =>
                    setCurrentPage((page) => page - 1)
                  }
                  className="p-2 rounded-lg border border-slate-200 disabled:opacity-40"
                >
                  <ChevronLeft size={19} />
                </button>

                <span className="text-sm font-semibold px-3">
                  {currentPage} / {totalPages}
                </span>

                <button
                  disabled={currentPage === totalPages}
                  onClick={() =>
                    setCurrentPage((page) => page + 1)
                  }
                  className="p-2 rounded-lg border border-slate-200 disabled:opacity-40"
                >
                  <ChevronRight size={19} />
                </button>

              </div>

            </div>

          </div>

        </main>

      </div>

      {/* EMPLOYEE MODAL */}
      <EmployeeModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingEmployee(null);
        }}
        onSave={handleSave}
        employee={editingEmployee}
      />

    </div>
  );
}

export default Employees;
