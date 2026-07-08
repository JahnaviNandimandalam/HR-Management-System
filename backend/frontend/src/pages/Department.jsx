import { useEffect, useState } from "react";
import axios from "axios";
import { Plus, Search, Trash2, Users, Building2, Mail } from "lucide-react";
import showToast from "../utils/toast";
import Sidebar from "../components/Sidebar";

function Department() {
  const [departments, setDepartments] = useState([]);
  const [filteredDepartments, setFilteredDepartments] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedDept, setSelectedDept] = useState(null);

  const [form, setForm] = useState({
    departmentName: "",
    description: "",
    headOfDepartment: "",
    email: "",
    employeeCount: ""
  });

  useEffect(() => {
    fetchDepartments();
  }, []);

  useEffect(() => {
    filterDepartments();
  }, [searchTerm, departments]);

  const fetchDepartments = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/departments");
      setDepartments(res.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  const filterDepartments = () => {
    if (searchTerm.trim() === "") {
      setFilteredDepartments(departments);
    } else {
      const filtered = departments.filter(dept =>
        dept.departmentName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dept.headOfDepartment?.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredDepartments(filtered);
    }
  };

  const addDepartment = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/departments/add", form);
      setDepartments([res.data.department, ...departments]);
      setForm({
        departmentName: "",
        description: "",
        headOfDepartment: "",
        email: "",
        employeeCount: ""
      });
      setShowAddForm(false);
      showToast("Department added successfully", "success");
    } catch (error) {
      console.log(error);
      showToast("Failed to add department", "error");
    }
  };

  const deleteDepartment = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/departments/${id}`);
      setDepartments(departments.filter(dept => dept._id !== id));
      showToast("Department deleted", "success");
    } catch (error) {
      console.log(error);
      showToast("Failed to delete", "error");
    }
  };

  return (
    <div className="h-screen bg-gradient-to-br from-black via-purple-950 to-violet-900 text-white flex overflow-hidden">
      <Sidebar />
      
      <div className="flex-1 overflow-y-auto ml-64 p-6">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-5xl font-bold">Department Management</h1>
            <p className="text-gray-400 text-lg mt-2">Manage company departments</p>
          </div>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-gradient-to-r from-violet-600 to-purple-700 text-white px-6 py-3 rounded-2xl flex gap-2 items-center font-semibold hover:scale-105 transition shadow-lg"
          >
            <Plus size={20} />
            Add Department
          </button>
        </div>

        {showAddForm && (
          <div className="bg-black/40 backdrop-blur-xl rounded-3xl border border-purple-500/30 shadow-xl p-8 mb-8">
            <h2 className="text-3xl font-bold mb-6">Add New Department</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <input
                className="border border-purple-500/30 bg-black/40 backdrop-blur-xl p-4 rounded-2xl text-white placeholder-gray-500 md:col-span-2"
                placeholder="Department Name"
                value={form.departmentName}
                onChange={e => setForm({ ...form, departmentName: e.target.value })}
              />
              <textarea
                className="border border-purple-500/30 bg-black/40 backdrop-blur-xl p-4 rounded-2xl text-white placeholder-gray-500 md:col-span-2"
                placeholder="Description"
                value={form.description}
                onChange={e => setForm({ ...form, description: e.target.value })}
                rows="3"
              />
              <input
                className="border border-purple-500/30 bg-black/40 backdrop-blur-xl p-4 rounded-2xl text-white placeholder-gray-500"
                placeholder="Head of Department"
                value={form.headOfDepartment}
                onChange={e => setForm({ ...form, headOfDepartment: e.target.value })}
              />
              <input
                className="border border-purple-500/30 bg-black/40 backdrop-blur-xl p-4 rounded-2xl text-white placeholder-gray-500"
                placeholder="Email"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
              />
              <input
                type="number"
                className="border border-purple-500/30 bg-black/40 backdrop-blur-xl p-4 rounded-2xl text-white placeholder-gray-500"
                placeholder="Employee Count"
                value={form.employeeCount}
                onChange={e => setForm({ ...form, employeeCount: e.target.value })}
              />
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={addDepartment}
                className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition"
              >
                Save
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

        <div className="mb-8">
          <div className="bg-black/40 backdrop-blur-xl border border-purple-500/30 rounded-2xl p-4 flex gap-3 items-center">
            <Search size={24} className="text-purple-400" />
            <input
              type="text"
              placeholder="Search by department name or head..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="bg-transparent outline-none w-full text-white placeholder-gray-500"
            />
          </div>
        </div>

        <div className="mb-6 text-gray-400">
          <p className="text-lg">Found <span className="text-white font-bold">{filteredDepartments.length}</span> department{filteredDepartments.length !== 1 ? "s" : ""}</p>
        </div>

        {filteredDepartments.length === 0 ? (
          <div className="bg-black/40 backdrop-blur-xl rounded-3xl border border-purple-500/30 shadow-xl p-12 text-center">
            <p className="text-gray-400 text-xl">No departments found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDepartments.map(dept => (
              <div
                key={dept._id}
                onClick={() => setSelectedDept(dept)}
                className="bg-black/40 backdrop-blur-xl rounded-3xl border border-purple-500/30 shadow-xl p-6 hover:shadow-purple-500/40 hover:scale-105 transition cursor-pointer"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 flex items-center justify-center text-white font-bold">
                    {dept.departmentName?.charAt(0).toUpperCase() || "D"}
                  </div>
                  <button
                    onClick={e => {
                      e.stopPropagation();
                      deleteDepartment(dept._id);
                    }}
                    className="p-2 hover:bg-red-500/20 rounded-lg transition"
                  >
                    <Trash2 size={18} className="text-red-400" />
                  </button>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{dept.departmentName}</h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{dept.description}</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-gray-300">
                    <Building2 size={16} className="text-blue-400" />
                    <span className="text-sm">{dept.headOfDepartment}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-300">
                    <Users size={16} className="text-green-400" />
                    <span className="text-sm">{dept.employeeCount || 0} employees</span>
                  </div>
                  {dept.email && (
                    <div className="flex items-center gap-2 text-gray-300">
                      <Mail size={16} className="text-yellow-400" />
                      <a href={`mailto:${dept.email}`} className="text-sm hover:text-yellow-300">{dept.email}</a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedDept && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999]" onClick={() => setSelectedDept(null)}>
          <div className="bg-gradient-to-br from-slate-950 via-purple-950 to-black rounded-3xl border border-purple-500/30 shadow-2xl p-8 max-w-2xl w-full mx-4" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-start mb-6">
              <h2 className="text-3xl font-bold text-white">{selectedDept.departmentName}</h2>
              <button onClick={() => setSelectedDept(null)} className="text-gray-400 hover:text-white text-3xl">×</button>
            </div>
            <p className="text-gray-300 mb-6">{selectedDept.description}</p>
            <div className="grid md:grid-cols-2 gap-6">
              <InfoItem icon={<Building2 size={20} />} label="Head of Department" value={selectedDept.headOfDepartment} />
              <InfoItem icon={<Mail size={20} />} label="Email" value={selectedDept.email} />
              <InfoItem icon={<Users size={20} />} label="Employees" value={selectedDept.employeeCount || 0} />
            </div>
            <button
              onClick={() => setSelectedDept(null)}
              className="w-full mt-6 bg-gradient-to-r from-violet-600 to-purple-700 text-white py-3 rounded-2xl font-semibold hover:scale-105 transition"
            >
              Close
            </button>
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

export default Department;
