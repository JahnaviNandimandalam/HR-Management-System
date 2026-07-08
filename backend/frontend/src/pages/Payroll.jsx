import { useEffect, useState } from "react";
import axios from "axios";
import { Plus, Search, Trash2, User, Wallet, Calendar, Briefcase } from "lucide-react";
import showToast from "../utils/toast";
import Sidebar from "../components/Sidebar";

function Payroll() {
  const [payrolls, setPayrolls] = useState([]);
  const [filteredPayrolls, setFilteredPayrolls] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedPayroll, setSelectedPayroll] = useState(null);

  const [form, setForm] = useState({
    employeeId: "",
    employeeName: "",
    salary: "",
    bonus: "",
    deductions: "",
    netSalary: "",
    month: "",
    status: "pending"
  });

  useEffect(() => {
    fetchPayrolls();
  }, []);

  useEffect(() => {
    filterPayrolls();
  }, [searchTerm, payrolls]);

  const fetchPayrolls = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/payroll");
      setPayrolls(res.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  const filterPayrolls = () => {
    if (searchTerm.trim() === "") {
      setFilteredPayrolls(payrolls);
    } else {
      const filtered = payrolls.filter(pay =>
        pay.employeeName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        pay.employeeId?.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredPayrolls(filtered);
    }
  };

  const addPayroll = async () => {
    if (
  !form.employeeId.trim() ||
  !form.employeeName.trim() ||
  !form.salary ||
  !form.month
) {
  showToast("Please fill all required fields", "error");
  return;
}
    const payload = {
      employeeId: form.employeeId,
      employeeName: form.employeeName,
      basic: Number(form.salary) || 0,
      allowance: Number(form.bonus) || 0,
      deduction: Number(form.deductions) || 0,
      month: form.month,
      status: form.status || "Pending"
    };

    try {
      const res = await axios.post("http://localhost:5000/api/payroll/add", payload);
      setPayrolls(prev => [res.data.payroll, ...prev]);
      setForm({
        employeeId: "",
        employeeName: "",
        salary: "",
        bonus: "",
        deductions: "",
        netSalary: "",
        month: "",
        status: "pending"
      });
      setShowAddForm(false);
      showToast("Payroll added successfully", "success");
    } catch (error) {
      console.log(error);
      showToast("Failed to add payroll", "error");
    }
  };

  const deletePayroll = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/payroll/delete/${id}`);
      setPayrolls(prev => prev.filter(pay => pay._id !== id));
      showToast("Payroll deleted", "success");
    } catch (error) {
      console.log(error);
      showToast("Failed to delete", "error");
    }
  };

  const getStatusColor = (status) => {
    if (status === "paid") return "bg-green-500/20 text-green-300 border-green-500/30";
    if (status === "rejected") return "bg-red-500/20 text-red-300 border-red-500/30";
    return "bg-yellow-500/20 text-yellow-300 border-yellow-500/30";
  };

  return (
    <div className="h-screen bg-gradient-to-br from-black via-purple-950 to-violet-900 text-white flex overflow-hidden">
      <Sidebar />
      
      <div className="flex-1 overflow-y-auto ml-64 p-6">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-5xl font-bold">Payroll Management</h1>
            <p className="text-gray-400 text-lg mt-2">Manage employee payroll and salary</p>
          </div>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-gradient-to-r from-violet-600 to-purple-700 text-white px-6 py-3 rounded-2xl flex gap-2 items-center font-semibold hover:scale-105 transition shadow-lg"
          >
            <Plus size={20} />
            Add Payroll
          </button>
        </div>

        {showAddForm && (
          <div className="bg-black/40 backdrop-blur-xl rounded-3xl border border-purple-500/30 shadow-xl p-8 mb-8">
            <h2 className="text-3xl font-bold mb-6">Add Payroll</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <input
                className="border border-purple-500/30 bg-black/40 backdrop-blur-xl p-4 rounded-2xl text-white placeholder-gray-500"
                placeholder="Employee ID"
                value={form.employeeId}
                onChange={e => setForm({ ...form, employeeId: e.target.value })}
              />
              <input
                className="border border-purple-500/30 bg-black/40 backdrop-blur-xl p-4 rounded-2xl text-white placeholder-gray-500"
                placeholder="Employee Name"
                value={form.employeeName}
                onChange={e => setForm({ ...form, employeeName: e.target.value })}
              />
              <input
                type="number"
                className="border border-purple-500/30 bg-black/40 backdrop-blur-xl p-4 rounded-2xl text-white placeholder-gray-500"
                placeholder="Base Salary"
                value={form.salary}
                onChange={e => setForm({ ...form, salary: e.target.value })}
              />
              <input
                type="number"
                className="border border-purple-500/30 bg-black/40 backdrop-blur-xl p-4 rounded-2xl text-white placeholder-gray-500"
                placeholder="Bonus"
                value={form.bonus}
                onChange={e => setForm({ ...form, bonus: e.target.value })}
              />
              <input
                type="number"
                className="border border-purple-500/30 bg-black/40 backdrop-blur-xl p-4 rounded-2xl text-white placeholder-gray-500"
                placeholder="Deductions"
                value={form.deductions}
                onChange={e => setForm({ ...form, deductions: e.target.value })}
              />
              <input
                type="month"
                className="border border-purple-500/30 bg-black/40 backdrop-blur-xl p-4 rounded-2xl text-white"
                value={form.month}
                onChange={e => setForm({ ...form, month: e.target.value })}
              />
              <select
                className="border border-purple-500/30 bg-black/40 backdrop-blur-xl p-4 rounded-2xl text-white md:col-span-2"
                value={form.status}
                onChange={e => setForm({ ...form, status: e.target.value })}
              >
                <option value="pending">Pending</option>
                <option value="paid">Paid</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={addPayroll}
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
              placeholder="Search by employee name or ID..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="bg-transparent outline-none w-full text-white placeholder-gray-500"
            />
          </div>
        </div>

        <div className="mb-6 text-gray-400">
          <p className="text-lg">Found <span className="text-white font-bold">{filteredPayrolls.length}</span> payroll record{filteredPayrolls.length !== 1 ? "s" : ""}</p>
        </div>

        {filteredPayrolls.length === 0 ? (
          <div className="bg-black/40 backdrop-blur-xl rounded-3xl border border-purple-500/30 shadow-xl p-12 text-center">
            <p className="text-gray-400 text-xl">No payroll records found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPayrolls.map(pay => (
              <div
                key={pay._id}
                onClick={() => setSelectedPayroll(pay)}
                className="bg-black/40 backdrop-blur-xl rounded-3xl border border-purple-500/30 shadow-xl p-6 hover:shadow-purple-500/40 hover:scale-105 transition cursor-pointer"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 flex items-center justify-center text-white font-bold">
                    {pay.employeeName?.charAt(0).toUpperCase() || "E"}
                  </div>
                  <button
                    onClick={e => {
                      e.stopPropagation();
                      deletePayroll(pay._id);
                    }}
                    className="p-2 hover:bg-red-500/20 rounded-lg transition"
                  >
                    <Trash2 size={18} className="text-red-400" />
                  </button>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{pay.employeeName}</h3>
                <p className="text-purple-400 text-sm mb-4">ID: {pay.employeeId}</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className={`px-3 py-1 rounded-lg text-sm font-semibold border ${getStatusColor(pay.status)}`}>
                      {pay.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-300">
                    <Wallet size={16} className="text-green-400" />
                    <span className="text-sm font-bold text-green-300">₹{Number(pay.netSalary || 0).toLocaleString()}</span>
                  </div>
                  {pay.month && (
                    <div className="flex items-center gap-2 text-gray-300">
                    <Calendar size={16} className="text-white" />
                      <span className="text-sm">{pay.month}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedPayroll && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999]" onClick={() => setSelectedPayroll(null)}>
          <div className="bg-gradient-to-br from-slate-950 via-purple-950 to-black rounded-3xl border border-purple-500/30 shadow-2xl p-8 max-w-2xl w-full mx-4" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-start mb-6">
              <h2 className="text-3xl font-bold text-white">{selectedPayroll.employeeName}</h2>
              <button onClick={() => setSelectedPayroll(null)} className="text-gray-400 hover:text-white text-3xl">×</button>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <InfoItem icon={<User size={20} />} label="Employee ID" value={selectedPayroll.employeeId} />
              <InfoItem icon={<Briefcase size={20} />} label="Status" value={selectedPayroll.status} />
              <InfoItem icon={<Wallet size={20} />} label="Base Salary" value={`₹${Number(selectedPayroll.basic || 0).toLocaleString()}`} />
              <InfoItem icon={<Wallet size={20} />} label="Bonus" value={`₹${Number(selectedPayroll.allowance || 0).toLocaleString()}`} />
              <InfoItem icon={<Wallet size={20} />} label="Deductions" value={`₹${Number(selectedPayroll.deduction || 0).toLocaleString()}`} />
              <InfoItem icon={<Wallet size={20} />} label="Net Salary" value={`₹${Number(selectedPayroll.netSalary || 0).toLocaleString()}`} />
              {selectedPayroll.month && <InfoItem icon={<Calendar size={20} className="text-white" />} label="Month" value={selectedPayroll.month} />}
            </div>
            <button
              onClick={() => setSelectedPayroll(null)}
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

export default Payroll;
