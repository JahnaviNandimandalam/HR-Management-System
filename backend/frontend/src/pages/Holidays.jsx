import { useEffect, useState } from "react";
import axios from "axios";
import { Plus, Search, Trash2, Calendar, MapPin, Edit2 } from "lucide-react";
import showToast from "../utils/toast";
import Sidebar from "../components/Sidebar";

function Holidays() {
  const [holidays, setHolidays] = useState([]);
  const [filteredHolidays, setFilteredHolidays] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedHoliday, setSelectedHoliday] = useState(null);
  const [editingHoliday, setEditingHoliday] = useState(null);
  const [addStatus, setAddStatus] = useState(null); // {type: 'success'|'error', message: ''}

  const [form, setForm] = useState({
    holidayName: "",
    date: "",
    description: "",
    type: "National Holiday"
  });
  const [editForm, setEditForm] = useState({
    holidayName: "",
    date: "",
    description: "",
    type: "National Holiday"
  });

  useEffect(() => {
    fetchHolidays();
  }, []);

  useEffect(() => {
    filterHolidays();
  }, [searchTerm, holidays]);

  const fetchHolidays = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/holidays");
      setHolidays(res.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  const filterHolidays = () => {
    if (searchTerm.trim() === "") {
      setFilteredHolidays(holidays);
    } else {
      const filtered = holidays.filter(hol =>
        hol.holidayName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        hol.name?.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredHolidays(filtered);
    }
  };

  const addHoliday = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/holidays/add", form);
      // backend may return the created holiday in different shapes
      const created = res.data?.holiday || res.data;
      if (created) {
        setHolidays(prev => [created, ...(prev || [])]);
      }
      // clear form and close
      setForm({ holidayName: "", date: "", description: "", type: "National Holiday" });
      setShowAddForm(false);
      // refresh from server to ensure consistent state
      fetchHolidays();
      // show inline success message
      setAddStatus({ type: 'success', message: 'Holiday added successfully' });
      setTimeout(() => setAddStatus(null), 3000);
    } catch (error) {
      console.log(error);
      setAddStatus({ type: 'error', message: 'Failed to add holiday' });
      setTimeout(() => setAddStatus(null), 3000);
    }
  };

  const deleteHoliday = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/holidays/delete/${id}`);
      setHolidays(holidays.filter(hol => hol._id !== id));
      showToast("Holiday deleted", "success");
    } catch (error) {
      console.log(error);
      showToast("Failed to delete", "error");
    }
  };

  const startEdit = (holiday) => {
    setEditingHoliday(holiday);
    setEditForm({
      holidayName: holiday.holidayName || holiday.name || "",
      date: holiday.date ? holiday.date.substring(0, 10) : "",
      description: holiday.description || "",
      type: holiday.type || "National Holiday"
    });
  };

  const updateHoliday = async () => {
    try {
      const res = await axios.put(`http://localhost:5000/api/holidays/update/${editingHoliday._id}`, editForm);
      setHolidays(holidays.map(hol => hol._id === editingHoliday._id ? res.data : hol));
      setEditingHoliday(null);
      showToast("Holiday updated successfully", "success");
    } catch (error) {
      console.log(error);
      showToast("Failed to update holiday", "error");
    }
  };

  return (
    <div className="h-screen bg-gradient-to-br from-black via-purple-950 to-violet-900 text-white flex overflow-hidden">
      <Sidebar />
      
      <div className="flex-1 overflow-y-auto ml-64 p-6">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-5xl font-bold">Holiday Management</h1>
            <p className="text-gray-400 text-lg mt-2">Manage company holidays and events</p>
          </div>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-gradient-to-r from-violet-600 to-purple-700 text-white px-6 py-3 rounded-2xl flex gap-2 items-center font-semibold hover:scale-105 transition shadow-lg"
          >
            <Plus size={20} />
            Add Holiday
          </button>
        </div>

        {showAddForm && (
          <div className="bg-black/40 backdrop-blur-xl rounded-3xl border border-purple-500/30 shadow-xl p-8 mb-8">
            <h2 className="text-3xl font-bold mb-6">Add New Holiday</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <input
                className="border border-purple-500/30 bg-black/40 backdrop-blur-xl p-4 rounded-2xl text-white placeholder-gray-500 md:col-span-2"
                placeholder="Holiday Name"
                value={form.holidayName}
                onChange={e => setForm({ ...form, holidayName: e.target.value })}
              />
              <input
                type="date"
                className="border border-purple-500/30 bg-black/40 backdrop-blur-xl p-4 rounded-2xl text-white"
                value={form.date}
                onChange={e => setForm({ ...form, date: e.target.value })}
              />
              <select
                className="border border-purple-500/30 bg-black/40 backdrop-blur-xl p-4 rounded-2xl text-white"
                value={form.type}
                onChange={e => setForm({ ...form, type: e.target.value })}
              >
                <option>National Holiday</option>
                <option>Festival</option>
                <option>Company Event</option>
                <option>Other</option>
              </select>
              <textarea
                className="border border-purple-500/30 bg-black/40 backdrop-blur-xl p-4 rounded-2xl text-white placeholder-gray-500 md:col-span-2"
                placeholder="Description"
                value={form.description}
                onChange={e => setForm({ ...form, description: e.target.value })}
                rows="3"
              />
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={addHoliday}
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

        {addStatus && (
          <div className={`mb-6 p-4 rounded-2xl ${addStatus.type === 'success' ? 'bg-emerald-600/20 border border-emerald-500/30 text-emerald-200' : 'bg-red-600/10 border border-red-500/20 text-red-200'}`}>
            <p className="font-medium">{addStatus.message}</p>
          </div>
        )}

        <div className="mb-8">
          <div className="bg-black/40 backdrop-blur-xl border border-purple-500/30 rounded-2xl p-4 flex gap-3 items-center">
            <Search size={24} className="text-purple-400" />
            <input
              type="text"
              placeholder="Search by holiday name..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="bg-transparent outline-none w-full text-white placeholder-gray-500"
            />
          </div>
        </div>

        <div className="mb-6 text-gray-400">
          <p className="text-lg">Found <span className="text-white font-bold">{filteredHolidays.length}</span> holiday{filteredHolidays.length !== 1 ? "s" : ""}</p>
        </div>

        {filteredHolidays.length === 0 ? (
          <div className="bg-black/40 backdrop-blur-xl rounded-3xl border border-purple-500/30 shadow-xl p-12 text-center">
            <p className="text-gray-400 text-xl">No holidays found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredHolidays.map(hol => (
              <div
                key={hol._id}
                onClick={() => setSelectedHoliday(hol)}
                className="bg-black/40 backdrop-blur-xl rounded-3xl border border-purple-500/30 shadow-xl p-6 hover:shadow-purple-500/40 hover:scale-105 transition cursor-pointer"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 flex items-center justify-center text-white font-bold">
                    🎉
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={e => {
                        e.stopPropagation();
                        startEdit(hol);
                      }}
                      className="p-2 hover:bg-purple-500/20 rounded-lg transition"
                    >
                      <Edit2 size={18} className="text-blue-400" />
                    </button>
                    <button
                      onClick={e => {
                        e.stopPropagation();
                        deleteHoliday(hol._id);
                      }}
                      className="p-2 hover:bg-red-500/20 rounded-lg transition"
                    >
                      <Trash2 size={18} className="text-red-400" />
                    </button>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{hol.holidayName || hol.name}</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-gray-300">
                    <Calendar size={16} className="text-white" />
                    <span className="text-sm">{hol.date ? new Date(hol.date).toLocaleDateString() : "N/A"}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-300">
                    <MapPin size={16} className="text-red-400" />
                    <span className="text-sm">{hol.type}</span>
                  </div>
                  {hol.description && <p className="text-gray-400 text-sm line-clamp-2">{hol.description}</p>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedHoliday && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999]" onClick={() => setSelectedHoliday(null)}>
          <div className="bg-gradient-to-br from-slate-950 via-purple-950 to-black rounded-3xl border border-purple-500/30 shadow-2xl p-8 max-w-2xl w-full mx-4" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-start mb-6">
              <h2 className="text-3xl font-bold text-white">{selectedHoliday.holidayName || selectedHoliday.name}</h2>
              <button onClick={() => setSelectedHoliday(null)} className="text-gray-400 hover:text-white text-3xl">×</button>
            </div>
            <p className="text-gray-300 mb-6">{selectedHoliday.description}</p>
            <div className="grid md:grid-cols-2 gap-6">
              <InfoItem icon={<Calendar size={20} className="text-white" />} label="Date" value={selectedHoliday.date ? new Date(selectedHoliday.date).toLocaleDateString() : "N/A"} />
              <InfoItem icon={<MapPin size={20} />} label="Type" value={selectedHoliday.type} />
            </div>
            <button
              onClick={() => setSelectedHoliday(null)}
              className="w-full mt-6 bg-gradient-to-r from-violet-600 to-purple-700 text-white py-3 rounded-2xl font-semibold hover:scale-105 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {editingHoliday && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[9999]">
          <div className="bg-slate-900 rounded-3xl border border-purple-500/30 p-8 w-[700px]">
            <h2 className="text-3xl font-bold text-white mb-6">Edit Holiday</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <input
                className="border border-purple-500/30 bg-black/40 p-4 rounded-2xl text-white md:col-span-2"
                value={editForm.holidayName}
                onChange={e => setEditForm({ ...editForm, holidayName: e.target.value })}
              />
              <input
                type="date"
                className="border border-purple-500/30 bg-black/40 p-4 rounded-2xl text-white"
                value={editForm.date}
                onChange={e => setEditForm({ ...editForm, date: e.target.value })}
              />
              <select
                className="border border-purple-500/30 bg-black/40 p-4 rounded-2xl text-white"
                value={editForm.type}
                onChange={e => setEditForm({ ...editForm, type: e.target.value })}
              >
                <option>National Holiday</option>
                <option>Festival</option>
                <option>Company Event</option>
                <option>Other</option>
              </select>
              <textarea
                className="border border-purple-500/30 bg-black/40 p-4 rounded-2xl text-white md:col-span-2"
                rows="3"
                value={editForm.description}
                onChange={e => setEditForm({ ...editForm, description: e.target.value })}
              />
            </div>
            <div className="flex gap-4 mt-8">
              <button onClick={updateHoliday} className="bg-green-600 px-6 py-3 rounded-xl text-white font-bold">Update Holiday</button>
              <button onClick={() => setEditingHoliday(null)} className="bg-red-600 px-6 py-3 rounded-xl text-white font-bold">Cancel</button>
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

export default Holidays;
