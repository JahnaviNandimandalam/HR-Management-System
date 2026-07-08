import { useEffect, useState } from "react";
import axios from "axios";
import { Search, Trash2, User, Clock, Mail, Eye } from "lucide-react";
import showToast from "../utils/toast";
import Sidebar from "../components/Sidebar";

function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [filteredNotifications, setFilteredNotifications] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedNotification, setSelectedNotification] = useState(null);

  useEffect(() => {
    fetchNotifications();
    const timer = setInterval(fetchNotifications, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    filterNotifications();
  }, [searchTerm, notifications]);

  const fetchNotifications = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/notifications");
      setNotifications(res.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  const filterNotifications = () => {
    if (searchTerm.trim() === "") {
      setFilteredNotifications(notifications);
    } else {
      const filtered = notifications.filter(notif =>
        notif.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        notif.message?.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredNotifications(filtered);
    }
  };

  const markAsRead = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/notifications/read/${id}`);
      setNotifications(notifications.map(n => n._id === id ? { ...n, read: true } : n));
    } catch (error) {
      console.log(error);
    }
  };

  const deleteNotification = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/notifications/${id}`);
      setNotifications(notifications.filter(n => n._id !== id));
      showToast("Notification deleted", "success");
    } catch (error) {
      console.log(error);
      showToast("Failed to delete", "error");
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="h-screen bg-gradient-to-br from-black via-purple-950 to-violet-900 text-white flex overflow-hidden">
      <Sidebar />
      
      <div className="flex-1 overflow-y-auto ml-64 p-6">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-5xl font-bold">Notifications</h1>
            <p className="text-gray-400 text-lg mt-2">View all system notifications</p>
          </div>
          <div className="bg-gradient-to-r from-violet-600 to-purple-700 text-white px-6 py-3 rounded-2xl font-semibold">
            {unreadCount} Unread
          </div>
        </div>

        <div className="mb-8">
          <div className="bg-black/40 backdrop-blur-xl border border-purple-500/30 rounded-2xl p-4 flex gap-3 items-center">
            <Search size={24} className="text-purple-400" />
            <input
              type="text"
              placeholder="Search notifications..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="bg-transparent outline-none w-full text-white placeholder-gray-500"
            />
          </div>
        </div>

        <div className="mb-6 text-gray-400">
          <p className="text-lg">Found <span className="text-white font-bold">{filteredNotifications.length}</span> notification{filteredNotifications.length !== 1 ? "s" : ""}</p>
        </div>

        {filteredNotifications.length === 0 ? (
          <div className="bg-black/40 backdrop-blur-xl rounded-3xl border border-purple-500/30 shadow-xl p-12 text-center">
            <p className="text-gray-400 text-xl">No notifications found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredNotifications.map(notif => (
              <div
                key={notif._id}
                onClick={() => {
                  if (!notif.read) markAsRead(notif._id);
                  setSelectedNotification(notif);
                }}
                className={`bg-black/40 backdrop-blur-xl rounded-3xl border shadow-xl p-6 hover:shadow-purple-500/40 transition cursor-pointer ${
                  notif.read ? "border-purple-500/30" : "border-purple-400/50 bg-gradient-to-r from-purple-900/30 to-transparent"
                }`}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold text-white">{notif.title}</h3>
                      {!notif.read && <span className="px-2 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs font-semibold">NEW</span>}
                    </div>
                    <p className="text-gray-300 mb-3">{notif.message}</p>
                    <div className="flex items-center gap-4 text-gray-400 text-sm">
                      <div className="flex items-center gap-2">
                        <Clock size={14} />
                        <span>{notif.createdAt ? new Date(notif.createdAt).toLocaleDateString() : "N/A"}</span>
                      </div>
                      {notif.type && (
                        <div className="flex items-center gap-2">
                          <Mail size={14} />
                          <span>{notif.type}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={e => {
                        e.stopPropagation();
                        if (!notif.read) markAsRead(notif._id);
                        setSelectedNotification(notif);
                      }}
                      className="p-2 hover:bg-purple-500/20 rounded-lg transition"
                    >
                      <Eye size={18} className="text-blue-400" />
                    </button>
                    <button
                      onClick={e => {
                        e.stopPropagation();
                        deleteNotification(notif._id);
                      }}
                      className="p-2 hover:bg-red-500/20 rounded-lg transition"
                    >
                      <Trash2 size={18} className="text-red-400" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedNotification && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999]" onClick={() => setSelectedNotification(null)}>
          <div className="bg-gradient-to-br from-slate-950 via-purple-950 to-black rounded-3xl border border-purple-500/30 shadow-2xl p-8 max-w-2xl w-full mx-4" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-start mb-6">
              <h2 className="text-3xl font-bold text-white">{selectedNotification.title}</h2>
              <button onClick={() => setSelectedNotification(null)} className="text-gray-400 hover:text-white text-3xl">×</button>
            </div>
            <p className="text-gray-300 mb-6 text-lg leading-relaxed">{selectedNotification.message}</p>
            <div className="grid md:grid-cols-2 gap-6">
              <InfoItem icon={<Clock size={20} />} label="Date" value={selectedNotification.createdAt ? new Date(selectedNotification.createdAt).toLocaleDateString() : "N/A"} />
              <InfoItem icon={<Mail size={20} />} label="Type" value={selectedNotification.type || "System"} />
            </div>
            <button
              onClick={() => setSelectedNotification(null)}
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

export default Notifications;
