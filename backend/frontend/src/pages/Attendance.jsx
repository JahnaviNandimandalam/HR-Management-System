import { useEffect, useState } from "react";
import axios from "axios";
import { Plus, Search, Trash2, Calendar, User, Clock } from "lucide-react";
import showToast from "../utils/toast";
import Sidebar from "../components/Sidebar";

function Attendance() {
  const [attendance, setAttendance] = useState([]);
  const [filteredAttendance, setFilteredAttendance] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);

  const [form, setForm] = useState({
    employeeId: "",
    employeeName: "",
    date: "",
    status: "Present",
    checkInTime: "",
    checkOutTime: "",
    remarks: ""
  });

  useEffect(() => {
    fetchAttendance();
  }, []);

  useEffect(() => {
    filterAttendance();
  }, [searchTerm, attendance]);

  const fetchAttendance = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/attendance");
      setAttendance(res.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  const filterAttendance = () => {
    if (searchTerm.trim() === "") {
      setFilteredAttendance(attendance);
    } else {
      const filtered = attendance.filter(att =>
        att.employeeName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        att.employeeId?.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredAttendance(filtered);
    }
  };

  const addAttendance = async () => {
    try {
      const res = await axios.post(
  "http://localhost:5000/api/attendance/checkin",
  {
    employeeId: form.employeeId,
    employeeName: form.employeeName,
    date: form.date,
    status: form.status,
    checkIn: form.checkInTime,
    checkOut: form.checkOutTime,
    remarks: form.remarks,
  }
);
      setAttendance([res.data.attendance, ...attendance]);
      setForm({
        employeeId: "",
        employeeName: "",
        date: "",
        status: "Present",
        checkInTime: "",
        checkOutTime: "",
        remarks: ""
      });
      setShowAddForm(false);
      showToast("Attendance recorded successfully", "success");
    } catch (error) {
      console.log(error);
      showToast("Failed to record attendance", "error");
    }
  };

  const deleteAttendance = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/attendance/${id}`);
      setAttendance(attendance.filter(att => att._id !== id));
      showToast("Attendance deleted", "success");
    } catch (error) {
      console.log(error);
      showToast("Failed to delete", "error");
    }
  };

  const getStatusColor = (status) => {
  switch (status) {
    case "Present":
      return "bg-green-500/20 text-green-300 border-green-500/30";

    case "Absent":
      return "bg-red-500/20 text-red-300 border-red-500/30";

    case "Half Day":
      return "bg-yellow-500/20 text-yellow-300 border-yellow-500/30";

    case "Leave":
      return "bg-blue-500/20 text-blue-300 border-blue-500/30";

    case "Work From Home":
      return "bg-purple-500/20 text-purple-300 border-purple-500/30";

    default:
      return "bg-gray-500/20 text-gray-300 border-gray-500/30";
  }
};

  return (
    <div className="h-screen bg-gradient-to-br from-black via-purple-950 to-violet-900 text-white flex overflow-hidden">
      <Sidebar />
      
      <div className="flex-1 overflow-y-auto ml-64 p-6">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-5xl font-bold">Attendance Management</h1>
            <p className="text-gray-400 text-lg mt-2">Track employee attendance and check-in/out</p>
          </div>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-gradient-to-r from-violet-600 to-purple-700 text-white px-6 py-3 rounded-2xl flex gap-2 items-center font-semibold hover:scale-105 transition shadow-lg"
          >
            <Plus size={20} />
            Record Attendance
          </button>
        </div>

        {showAddForm && (
          <div className="bg-black/40 backdrop-blur-xl rounded-3xl border border-purple-500/30 shadow-xl p-8 mb-8">
            <h2 className="text-3xl font-bold mb-6">Record Attendance</h2>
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
                type="date"
                className="border border-purple-500/30 bg-black/40 backdrop-blur-xl p-4 rounded-2xl text-white"
                value={form.date}
                onChange={e => setForm({ ...form, date: e.target.value })}
              />
              <select
  className="border border-purple-500/30 bg-black/40 backdrop-blur-xl p-4 rounded-2xl text-white"
  value={form.status}
  onChange={(e) => {
  const status = e.target.value;

  setForm({
    ...form,
    status,
    checkInTime:
      status === "Leave" || status === "Absent"
        ? ""
        : form.checkInTime,
    checkOutTime:
      status === "Leave" || status === "Absent"
        ? ""
        : form.checkOutTime,
  });
}}
>
  <option value="Present">Present</option>
  <option value="Absent">Absent</option>
  <option value="Half Day">Half Day</option>
  <option value="Leave">Leave</option>
  <option value="Work From Home">Work From Home</option>
</select>
              {form.status !== "Leave" && form.status !== "Absent" && (
  <>
    <div>
      <label className="text-white block mb-2">
        Check-in Time
      </label>

      <input
        type="time"
        className="border border-purple-500/30 bg-black/40 backdrop-blur-xl p-4 rounded-2xl text-white w-full custom-time-input"
        value={form.checkInTime}
        onChange={e =>
          setForm({ ...form, checkInTime: e.target.value })
        }
      />
    </div>

    <div>
      <label className="text-white block mb-2">
        Check-out Time
      </label>

      <input
        type="time"
        className="border border-purple-500/30 bg-black/40 backdrop-blur-xl p-4 rounded-2xl text-white w-full custom-time-input"
        value={form.checkOutTime}
        onChange={e =>
          setForm({ ...form, checkOutTime: e.target.value })
        }
      />
    </div>
  </>
)}
              <textarea
                className="border border-purple-500/30 bg-black/40 backdrop-blur-xl p-4 rounded-2xl text-white placeholder-gray-500 md:col-span-2"
                placeholder="Remarks"
                value={form.remarks}
                onChange={e => setForm({ ...form, remarks: e.target.value })}
                rows="2"
              />
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={addAttendance}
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
          <p className="text-lg">Found <span className="text-white font-bold">{filteredAttendance.length}</span> record{filteredAttendance.length !== 1 ? "s" : ""}</p>
        </div>

        {filteredAttendance.length === 0 ? (
          <div className="bg-black/40 backdrop-blur-xl rounded-3xl border border-purple-500/30 shadow-xl p-12 text-center">
            <p className="text-gray-400 text-xl">No attendance records found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAttendance.map(att => (
              <div
                key={att._id}
                onClick={() => setSelectedRecord(att)}
                className="bg-black/40 backdrop-blur-xl rounded-3xl border border-purple-500/30 shadow-xl p-6 hover:shadow-purple-500/40 hover:scale-105 transition cursor-pointer"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 flex items-center justify-center text-white font-bold">
                    {att.employeeName?.charAt(0).toUpperCase() || "E"}
                  </div>
                  <button
                    onClick={e => {
                      e.stopPropagation();
                      deleteAttendance(att._id);
                    }}
                    className="p-2 hover:bg-red-500/20 rounded-lg transition"
                  >
                    <Trash2 size={18} className="text-red-400" />
                  </button>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{att.employeeName}</h3>
                <p className="text-purple-400 text-sm mb-4">ID: {att.employeeId}</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-gray-300">
                    <Calendar size={16} className="text-white" />
                    <span className="text-sm">{att.date ? new Date(att.date).toLocaleDateString() : "N/A"}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-3 py-1 rounded-lg text-sm font-semibold border ${getStatusColor(att.status)}`}>
                      {att.status}
                    </span>
                  </div>
                  {att.checkInTime && (
                    <div className="flex items-center gap-2 text-gray-300">
                      <Clock size={16} className="text-green-400" />
                      <span className="text-sm">{att.checkInTime}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedRecord && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999]" onClick={() => setSelectedRecord(null)}>
          <div className="bg-gradient-to-br from-slate-950 via-purple-950 to-black rounded-3xl border border-purple-500/30 shadow-2xl p-8 max-w-2xl w-full mx-4" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-start mb-6">
              <h2 className="text-3xl font-bold text-white">{selectedRecord.employeeName}</h2>
              <button onClick={() => setSelectedRecord(null)} className="text-gray-400 hover:text-white text-3xl">×</button>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <InfoItem icon={<User size={20} />} label="Employee ID" value={selectedRecord.employeeId} />
              <InfoItem icon={<Calendar size={20} className="text-white" />} label="Date" value={selectedRecord.date ? new Date(selectedRecord.date).toLocaleDateString() : "N/A"} />
              <InfoItem icon={<Search size={20} />} label="Status" value={selectedRecord.status} />
              <InfoItem icon={<Clock size={20} />} label="Check-in" value={selectedRecord.checkInTime || "N/A"} />
              <InfoItem icon={<Clock size={20} />} label="Check-out" value={selectedRecord.checkOutTime || "N/A"} />
              {selectedRecord.remarks && <InfoItem icon={<Search size={20} />} label="Remarks" value={selectedRecord.remarks} />}
            </div>
            <button
              onClick={() => setSelectedRecord(null)}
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

export default Attendance;
