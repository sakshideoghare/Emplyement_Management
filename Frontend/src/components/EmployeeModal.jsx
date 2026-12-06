
import { useState } from "react";
import { X } from "lucide-react";


const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  department: "Engineering",
  designation: "",
  joiningDate: "",
  password: "",
};


function EmployeeModalContent({ onClose, onSave, employee }) {
  const [form, setForm] = useState(() =>
    employee
      ? {
          fullName: employee.fullName,
          email: employee.email,
          phone: employee.phone,
          department: employee.department,
          designation: employee.designation,
          joiningDate: employee.joiningDate,
        }
      : initialForm
  );
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

if (
  !form.fullName.trim() ||
  !form.email.trim() ||
  !form.phone.trim() ||
  !form.designation.trim() ||
  !form.joiningDate ||
  (!employee && !form.password.trim())
) {
  setError("Please fill in all required fields.");
  return;
}

if (!employee && form.password.length < 8) {
  setError("Temporary password must be at least 8 characters.");
  return;
}

    if (!/^\d{10}$/.test(form.phone)) {
      setError("Phone number must contain exactly 10 digits.");
      return;
    }

    onSave(form);
  };

  return (
    <div className="fixed inset-0 z-[60] bg-slate-950/50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">

        <div className="flex justify-between items-center p-6 border-b border-slate-100">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              {employee ? "Edit Employee" : "Add New Employee"}
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Enter employee information below.
            </p>
          </div>

          <button onClick={onClose} className="text-slate-400 hover:text-slate-700">
            <X size={22} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

            {[
              { name: "fullName", label: "Full Name", placeholder: "Enter full name" },
              { name: "email", label: "Email Address", placeholder: "name@company.com", type: "email" },
              { name: "phone", label: "Phone Number", placeholder: "10-digit number" },
              { name: "designation", label: "Designation", placeholder: "e.g. Software Engineer" },
            ].map((field) => (
              <div key={field.name}>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  {field.label}
                </label>
                <input
                  type={field.type || "text"}
                  name={field.name}
                  value={form[field.name]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            ))}

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Department
              </label>
              <select
                name="department"
                value={form.department}
                onChange={handleChange}
                className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
              >
                {["Engineering", "Design", "Marketing", "Human Resources", "Finance", "Sales"].map((dept) => (
                  <option key={dept}>{dept}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Joining Date
              </label>
              <input
                type="date"
                name="joiningDate"
                value={form.joiningDate}
                onChange={handleChange}
                className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

{!employee && (
  <div>
    <label className="block text-sm font-semibold text-slate-700 mb-2">
      Temporary Password
    </label>

    <input
      type="password"
      name="password"
      value={form.password}
      onChange={handleChange}
      placeholder="Minimum 8 characters"
      className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
    />
  </div>
)}

          </div>

          {error && (
            <p className="text-sm text-red-600 bg-red-50 p-3 rounded-lg mt-5">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-3 mt-7">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 rounded-xl border border-slate-200 text-slate-600 font-semibold"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold"
            >
              {employee ? "Save Changes" : "Add Employee"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function EmployeeModal({ isOpen, onClose, onSave, employee }) {
  if (!isOpen) return null;

  const modalKey = employee
    ? employee.id ?? employee.email ?? employee.fullName
    : "new";

  return (
    <EmployeeModalContent
      key={`${isOpen}-${modalKey}`}
      onClose={onClose}
      onSave={onSave}
      employee={employee}
    />
  );
}

export default EmployeeModal;
