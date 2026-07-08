import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import { Plus, Search, Edit2, Trash2, Mail, Phone, Building2, Briefcase, Calendar } from "lucide-react";
import showToast from "../utils/toast";
import Sidebar from "../components/Sidebar";

function Employees() {
  const [searchParams] = useSearchParams();
  
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState(searchParams.get("search") || "");
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [editingEmployee, setEditingEmployee] = useState(null);

  const [form, setForm] = useState({
    employeeId: "",
    name: "",
    email: "",
    phone: "",
    department: "",
    designation: "",
    joiningDate: "",
    manager: ""
  });
  const [editForm, setEditForm] = useState({
  employeeId: "",
  name: "",
  email: "",
  phone: "",
  department: "",
  designation: "",
  joiningDate: "",
  manager: ""
});

  useEffect(() => {
    fetchEmployees();
  }, []);

  useEffect(() => {
    filterEmployees();
  }, [searchTerm, employees]);

  const fetchEmployees = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/employees");
      setEmployees(res.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  const filterEmployees = () => {
    if (searchTerm.trim() === "") {
      setFilteredEmployees(employees);
    } else {
      const filtered = employees.filter(emp =>
        emp.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.employeeId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.email?.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredEmployees(filtered);
    }
  };

  const addEmployee = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/employees/add",
        form
      );
      setEmployees([res.data.employee, ...employees]);
      setForm({
        employeeId: "",
        name: "",
        email: "",
        phone: "",
        department: "",
        designation: "",
        joiningDate: "",
        manager: ""
      });
      setShowAddForm(false);
      showToast("Employee Added Successfully", "success");
    } catch (error) {
      console.log(error);
      showToast("Failed to add employee", "error");
    }
  };

  const deleteEmployee = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/employees/${id}`);
      setEmployees(employees.filter(emp => emp._id !== id));
      showToast("Employee deleted successfully", "success");
    } catch (error) {
      console.log(error);
      showToast("Failed to delete employee", "error");
    }
  };
  const updateEmployee = async () => {
  try {

    await axios.put(
      `http://localhost:5000/api/employees/update/${editingEmployee._id}`,
      editForm
    );

    showToast("Employee updated successfully", "success");

    setEditingEmployee(null);

    fetchEmployees();

  } catch (error) {

    console.log(error);

    showToast("Failed to update employee", "error");

  }
};

  return (
    <div className="h-screen bg-gradient-to-br from-black via-purple-950 to-violet-900 text-white flex overflow-hidden">
      <Sidebar />
      
      <div className="flex-1 overflow-y-auto ml-64 p-6">
        {/* HEADER */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-5xl font-bold">Employee Management</h1>
            <p className="text-gray-400 text-lg mt-2">Manage and view all employees</p>
          </div>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-gradient-to-r from-violet-600 to-purple-700 text-white px-6 py-3 rounded-2xl flex gap-2 items-center font-semibold hover:scale-105 transition shadow-lg"
          >
            <Plus size={20} />
            Add Employee
          </button>
        </div>

        {/* ADD EMPLOYEE FORM */}
        {showAddForm && (
          <div className="bg-black/40 backdrop-blur-xl rounded-3xl border border-purple-500/30 shadow-xl p-8 mb-8">
            <h2 className="text-3xl font-bold mb-6">Add New Employee</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <input
                className="border border-purple-500/30 bg-black/40 backdrop-blur-xl p-4 rounded-2xl text-white placeholder-gray-500"
                placeholder="Employee ID"
                value={form.employeeId}
                onChange={e => setForm({ ...form, employeeId: e.target.value })}
              />
              <input
                className="border border-purple-500/30 bg-black/40 backdrop-blur-xl p-4 rounded-2xl text-white placeholder-gray-500"
                placeholder="Full Name"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
              />
              <input
                className="border border-purple-500/30 bg-black/40 backdrop-blur-xl p-4 rounded-2xl text-white placeholder-gray-500"
                placeholder="Email"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
              />
              <input
                className="border border-purple-500/30 bg-black/40 backdrop-blur-xl p-4 rounded-2xl text-white placeholder-gray-500"
                placeholder="Phone"
                value={form.phone}
                onChange={e => setForm({ ...form, phone: e.target.value })}
              />
              <select
                className="border border-purple-500/30 bg-black/40 backdrop-blur-xl p-4 rounded-2xl text-white"
                value={form.department}
                onChange={e => setForm({ ...form, department: e.target.value })}
              >
                <option value="">Select Department</option>
                <option>IT</option>
                <option>Human Resource</option>
                <option>Finance</option>
                <option>Marketing</option>
                <option>Operations</option>
                <option>Sales</option>
              </select>
              <select
                className="border border-purple-500/30 bg-black/40 backdrop-blur-xl p-4 rounded-2xl text-white"
                value={form.designation}
                onChange={e => setForm({ ...form, designation: e.target.value })}
              >
                <option value="">Select Designation</option>
                <option>HR Manager</option>
                <option>Software Engineer</option>
                <option>Project Manager</option>
                <option>Accountant</option>
                <option>Team Lead</option>
                <option>Intern</option>
                <option>Employee</option>
              </select>
              <input
                type="date"
                className="border border-purple-500/30 bg-black/40 backdrop-blur-xl p-4 rounded-2xl text-white"
                value={form.joiningDate}
                onChange={e => setForm({ ...form, joiningDate: e.target.value })}
              />
              <input
                className="border border-purple-500/30 bg-black/40 backdrop-blur-xl p-4 rounded-2xl text-white placeholder-gray-500"
                placeholder="Manager Name"
                value={form.manager}
                onChange={e => setForm({ ...form, manager: e.target.value })}
              />
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={addEmployee}
                className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition"
              >
                Save Employee
              </button>
              <button
                onClick={() => setShowAddForm(false)}
                className="bg-gray-600 text-white px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* SEARCH BAR */}
        <div className="mb-8">
          <div className="bg-black/40 backdrop-blur-xl border border-purple-500/30 rounded-2xl p-4 flex gap-3 items-center">
            <Search size={24} className="text-purple-400" />
            <input
              type="text"
              placeholder="Search by name, employee ID, or email..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="bg-transparent outline-none w-full text-white placeholder-gray-500"
            />
          </div>
        </div>

        {/* EMPLOYEE COUNT */}
        <div className="mb-6 text-gray-400">
          <p className="text-lg">Found <span className="text-white font-bold">{filteredEmployees.length}</span> employee{filteredEmployees.length !== 1 ? "s" : ""}</p>
        </div>

        {/* EMPLOYEES LIST */}
        {filteredEmployees.length === 0 ? (
          <div className="bg-black/40 backdrop-blur-xl rounded-3xl border border-purple-500/30 shadow-xl p-12 text-center">
            <p className="text-gray-400 text-xl">No employees found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEmployees.map(emp => (
              <div
                key={emp._id}
                onClick={() => setSelectedEmployee(emp)}
                className="bg-black/40 backdrop-blur-xl rounded-3xl border border-purple-500/30 shadow-xl p-6 hover:shadow-purple-500/40 hover:scale-105 transition cursor-pointer"
              >
                {/* HEADER */}
                <div className="flex justify-between items-start mb-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 flex items-center justify-center text-white font-bold text-xl">
                    {emp.name?.charAt(0).toUpperCase() || "E"}
                  </div>
                  <div className="flex gap-2">
                    <button
  onClick={(e) => {
    e.stopPropagation();

    setEditingEmployee(emp);

    setEditForm({
      employeeId: emp.employeeId,
      name: emp.name,
      email: emp.email,
      phone: emp.phone,
      department: emp.department,
      designation: emp.designation,
      joiningDate: emp.joiningDate
        ? emp.joiningDate.substring(0, 10)
        : "",
      manager: emp.manager || ""
    });
  }}
  className="p-2 hover:bg-purple-500/20 rounded-lg transition"
>
  <Edit2 size={18} className="text-blue-400" />
</button>
                    <button
                      onClick={e => {
                        e.stopPropagation();
                        deleteEmployee(emp._id);
                      }}
                      className="p-2 hover:bg-red-500/20 rounded-lg transition"
                    >
                      <Trash2 size={18} className="text-red-400" />
                    </button>
                  </div>
                </div>

                {/* NAME & ID */}
                <h3 className="text-xl font-bold text-white mb-1">{emp.name}</h3>
                <p className="text-purple-400 text-sm mb-4">ID: {emp.employeeId}</p>

                {/* DETAILS */}
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-gray-300">
                    <Mail size={16} className="text-blue-400" />
                    <a href={`mailto:${emp.email}`} className="text-sm hover:text-blue-300">{emp.email}</a>
                  </div>
                  <div className="flex items-center gap-3 text-gray-300">
                    <Phone size={16} className="text-green-400" />
                    <span className="text-sm">{emp.phone}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-300">
                    <Building2 size={16} className="text-orange-400" />
                    <span className="text-sm">{emp.department}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-300">
                    <Briefcase size={16} className="text-pink-400" />
                    <span className="text-sm">{emp.designation}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-300">
                    <Calendar size={16} className="text-white" />
                    <span className="text-sm">{emp.joiningDate ? new Date(emp.joiningDate).toLocaleDateString() : "N/A"}</span>
                  </div>
                </div>

                {/* MANAGER */}
                {emp.manager && (
                  <div className="mt-4 pt-4 border-t border-purple-500/20">
                    <p className="text-gray-400 text-xs mb-1">Manager</p>
                    <p className="text-white font-semibold">{emp.manager}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* EMPLOYEE DETAIL MODAL */}
      {selectedEmployee && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999]" onClick={() => setSelectedEmployee(null)}>
          <div className="bg-gradient-to-br from-slate-950 via-purple-950 to-black rounded-3xl border border-purple-500/30 shadow-2xl p-8 max-w-2xl w-full mx-4" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">{selectedEmployee.name}</h2>
                <p className="text-purple-400">Employee ID: {selectedEmployee.employeeId}</p>
              </div>
              <button onClick={() => setSelectedEmployee(null)} className="text-gray-400 hover:text-white text-3xl">×</button>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <InfoItem icon={<Mail size={20} />} label="Email" value={selectedEmployee.email} />
              <InfoItem icon={<Phone size={20} />} label="Phone" value={selectedEmployee.phone} />
              <InfoItem icon={<Building2 size={20} />} label="Department" value={selectedEmployee.department} />
              <InfoItem icon={<Briefcase size={20} />} label="Designation" value={selectedEmployee.designation} />
              <InfoItem icon={<Calendar size={20} className="text-white" />} label="Joining Date" value={selectedEmployee.joiningDate ? new Date(selectedEmployee.joiningDate).toLocaleDateString() : "N/A"} />
              <InfoItem icon={<Briefcase size={20} />} label="Manager" value={selectedEmployee.manager || "N/A"} />
            </div>

            <button
              onClick={() => setSelectedEmployee(null)}
              className="w-full mt-6 bg-gradient-to-r from-violet-600 to-purple-700 text-white py-3 rounded-2xl font-semibold hover:scale-105 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
      {editingEmployee && (
  <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[9999]">

    <div className="bg-slate-900 rounded-3xl border border-purple-500/30 p-8 w-[700px]">

      <h2 className="text-3xl font-bold text-white mb-6">
        Edit Employee
      </h2>

      <div className="grid md:grid-cols-2 gap-4">

        <input
          className="border border-purple-500/30 bg-black/40 p-4 rounded-2xl text-white"
          value={editForm.employeeId}
          onChange={(e) =>
            setEditForm({ ...editForm, employeeId: e.target.value })
          }
        />

        <input
          className="border border-purple-500/30 bg-black/40 p-4 rounded-2xl text-white"
          value={editForm.name}
          onChange={(e) =>
            setEditForm({ ...editForm, name: e.target.value })
          }
        />

        <input
          className="border border-purple-500/30 bg-black/40 p-4 rounded-2xl text-white"
          value={editForm.email}
          onChange={(e) =>
            setEditForm({ ...editForm, email: e.target.value })
          }
        />

        <input
          className="border border-purple-500/30 bg-black/40 p-4 rounded-2xl text-white"
          value={editForm.phone}
          onChange={(e) =>
            setEditForm({ ...editForm, phone: e.target.value })
          }
        />

        <input
          className="border border-purple-500/30 bg-black/40 p-4 rounded-2xl text-white"
          value={editForm.department}
          onChange={(e) =>
            setEditForm({ ...editForm, department: e.target.value })
          }
        />

        <input
          className="border border-purple-500/30 bg-black/40 p-4 rounded-2xl text-white"
          value={editForm.designation}
          onChange={(e) =>
            setEditForm({ ...editForm, designation: e.target.value })
          }
        />

        <input
          type="date"
          className="border border-purple-500/30 bg-black/40 p-4 rounded-2xl text-white"
          value={editForm.joiningDate}
          onChange={(e) =>
            setEditForm({ ...editForm, joiningDate: e.target.value })
          }
        />

        <input
          className="border border-purple-500/30 bg-black/40 p-4 rounded-2xl text-white"
          value={editForm.manager}
          onChange={(e) =>
            setEditForm({ ...editForm, manager: e.target.value })
          }
        />

      </div>

      <div className="flex gap-4 mt-8">

        <button
          onClick={updateEmployee}
          className="bg-green-600 px-6 py-3 rounded-xl text-white font-bold"
        >
          Update Employee
        </button>

        <button
          onClick={() => setEditingEmployee(null)}
          className="bg-red-600 px-6 py-3 rounded-xl text-white font-bold"
        >
          Cancel
        </button>

      </div>

    </div>

  </div>
)}
    </div>
  );
}


function InfoItem({ icon, label, value }) {
  return (
    <div className="bg-white/5 border border-purple-500/20 rounded-2xl p-4">
      <div className="flex items-center gap-3 mb-2">
        <span className="text-purple-400">{icon}</span>
        <p className="text-gray-400 text-sm">{label}</p>
      </div>
      <p className="text-white font-semibold">{value}</p>
    </div>
  );
}

export default Employees;
