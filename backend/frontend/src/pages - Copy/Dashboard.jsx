import {
  Users,
  Building2,
  Wallet,
  Bell,
  Search,
  ChevronRight,
  LogOut,
  TrendingUp,
  Activity,
  Clock,
  CheckCircle,
  AlertCircle,
  Calendar
} from "lucide-react";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [payroll, setPayroll] = useState([]);
  const [user, setUser] = useState({});
  const [search, setSearch] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [unread, setUnread] = useState(0);
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [recentActivities, setRecentActivities] = useState([]);
  const [attendance,setAttendance] = useState([]);
  const [leaves,setLeaves] = useState([]);

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (savedUser) {
      setUser(savedUser);
    }
    loadData();
    getUnreadNotifications();

    // Refetch data every 10 seconds to show real-time updates
    const dataTimer = setInterval(() => {
      loadData();
    }, 10000);

    const notificationTimer = setInterval(() => {
      getUnreadNotifications();
    }, 5000);

    // Refetch data when page comes back into focus
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        loadData();
        getUnreadNotifications();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      clearInterval(dataTimer);
      clearInterval(notificationTimer);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  const loadData = async () => {
    try {
      const emp = await axios.get("http://localhost:5000/api/employees");
      const dep = await axios.get("http://localhost:5000/api/departments");
      const pay = await axios.get("http://localhost:5000/api/payroll");
      const att = await axios.get("http://localhost:5000/api/attendance").catch(
        () => ({ data: [] })
      );
      const lv = await axios.get("http://localhost:5000/api/leaves").catch(
        () => ({ data: [] })
      );

      setEmployees(emp.data);
      setDepartments(dep.data);
      setPayroll(pay.data);
      setAttendance(att.data || []);
      setLeaves(lv.data || []);

      // Generate real activities from actual data
      const activities = [];

      // Recent employees added (from employees data)
      if (emp.data && emp.data.length > 0) {
        const recentEmp = emp.data.slice(-3);
        recentEmp.forEach((employee) => {
          activities.push({
            id: `emp-${employee._id}`,
            title: "Employee Added",
            desc: `${employee.name || "Employee"} joined ${employee.department || "Company"}`,
            time: "Recently",
            type: "user",
            status: "success"
          });
        });
      }

      // Recent leaves (from leaves data)
      if (lv.data && lv.data.length > 0) {
        const recentLeaves = lv.data.slice(-3);
        recentLeaves.forEach((leave) => {
          activities.push({
            id: `leave-${leave._id}`,
            title: leave.status === "approved" ? "Leave Approved" : "Leave Request",
            desc: `${leave.employeeName || "Employee"} - ${leave.leaveType || "Leave"}`,
            time: "Recently",
            type: "check",
            status: leave.status === "approved" ? "success" : "warning"
          });
        });
      }

      // Recent attendance records (from attendance data)
      if (att.data && att.data.length > 0) {
        const recentAtt = att.data.slice(-2);
        recentAtt.forEach((record) => {
          activities.push({
            id: `att-${record._id}`,
            title: record.status === "Present" ? "Attendance Marked" : "Absence Recorded",
            desc: `${record.employeeName || "Employee"} - ${record.status || "Unknown"}`,
            time: "Today",
            type: "check",
            status: record.status === "Present" ? "success" : "warning"
          });
        });
      }

      setRecentActivities(activities.length > 0 ? activities : [
        {
          id: 1,
          title: "System Ready",
          desc: "Dashboard initialized successfully",
          time: "Just now",
          type: "user",
          status: "success"
        }
      ]);
    } catch (error) {
      console.log(error);
    }
  };

  const handleSearch = (value) => {
    setSearch(value);
    if (value.trim() === "") {
      setSearchResults([]);
      return;
    }

    let results = [];

    employees.forEach((emp) => {
      if (
        emp.name?.toLowerCase().includes(value.toLowerCase()) ||
        emp.employeeId?.toLowerCase().includes(value.toLowerCase()) ||
        emp.department?.toLowerCase().includes(value.toLowerCase())
      ) {
        results.push({
          type: "Employee",
          title: emp.name,
          desc: `ID: ${emp.employeeId} | ${emp.department}`
        });
      }
    });

    departments.forEach((dep) => {
      if (dep.name?.toLowerCase().includes(value.toLowerCase())) {
        results.push({
          type: "Department",
          title: dep.name,
          desc: "Department"
        });
      }
    });
attendance.forEach((att) => {
  if (
    att.employeeName?.toLowerCase().includes(value.toLowerCase()) ||
    att.employeeId?.toLowerCase().includes(value.toLowerCase()) ||
    att.status?.toLowerCase().includes(value.toLowerCase())
  ) {
    results.push({
      type: "Attendance",
      title: att.employeeName,
      desc: `${att.status} | ${att.date}`,
    });
  }
});
leaves.forEach((leave) => {
  if (
    leave.employeeName?.toLowerCase().includes(value.toLowerCase()) ||
    leave.leaveType?.toLowerCase().includes(value.toLowerCase()) ||
    leave.status?.toLowerCase().includes(value.toLowerCase())
  ) {
    results.push({
      type: "Leave",
      title: leave.employeeName,
      desc: `${leave.leaveType} | ${leave.status}`,
    });
  }
});
payroll.forEach((pay) => {
  if (
    pay.employeeName?.toLowerCase().includes(value.toLowerCase()) ||
    pay.employeeId?.toLowerCase().includes(value.toLowerCase()) ||
    pay.status?.toLowerCase().includes(value.toLowerCase())
  ) {
    results.push({
      type: "Payroll",
      title: pay.employeeName,
      desc: `₹${Number(pay.netSalary || 0).toLocaleString()} | ${pay.status}`,
    });
  }
});
    setSearchResults(results);
  };

  const getUnreadNotifications = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/notifications");
      setNotifications(res.data);
      const count = res.data.filter((n) => !n.read).length;
      setUnread(count);
    } catch (error) {
      console.log(error);
    }
  };

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const totalPayroll = payroll.reduce(
    (total, item) =>
      total + Number(item.netSalary || item.netPay || item.salary || 0),
    0
  );

  // Calculate real attendance rate from actual data
  let attendanceRate = 0;
  let presentCount = 0;
  let absentCount = 0;
  let leaveCount = 0;
  
  if (attendance && attendance.length > 0) {
    presentCount = attendance.filter(a => a.status === "Present").length;
    absentCount = attendance.filter(a => a.status === "Absent").length;
    leaveCount = attendance.filter(a => a.status === "Leave").length;
    const total = attendance.length;
    attendanceRate = total > 0 ? Math.round((presentCount / total) * 100) : 0;
  } else {
    attendanceRate = 0;
  }

  // Calculate real pending leaves from leaves data
  let leavesPending = 0;
  if (leaves && leaves.length > 0) {
    leavesPending = leaves.filter(l => l.status === "pending").length;
  }

  // Calculate performance from payroll data or average
  let avgPerformance = 8.5;
  if (payroll && payroll.length > 0) {
    const totalSalary = payroll.reduce((sum, p) => sum + Number(p.netSalary || p.salary || 0), 0);
    const avgSalary = totalSalary / payroll.length;
    avgPerformance = (avgSalary > 30000) ? 9.0 : (avgSalary > 20000) ? 8.5 : 7.5;
  }

  return (
    <div className="h-screen bg-gradient-to-br from-black via-purple-950 to-violet-900 text-white flex overflow-hidden">
      <Sidebar />
      
      <div className="flex-1 overflow-y-auto ml-64 p-6 bg-gradient-to-br from-black via-purple-950 to-violet-900 relative z-0">

        {/* TOP NAV */}
        <div className="p-5 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 flex justify-between items-center shadow-xl relative z-50 mb-4">
          <div className="relative flex-1">
            <div className="p-4 flex gap-3 w-[450px] rounded-2xl bg-black/40 border border-purple-400/30">
              <Search size={22} />
              <input
                placeholder="Search employee, department..."
                value={search}
                onChange={(e) => handleSearch(e.target.value)}
                className="bg-transparent outline-none w-full text-white"
              />
            </div>

            {searchResults.length > 0 && (
              <div className="absolute top-full left-0 bg-gradient-to-b from-slate-900 to-slate-800 shadow-xl rounded-xl w-[450px] mt-2 max-h-96 overflow-y-auto z-[99999] border border-purple-500/30">
                {searchResults.map((item, index) => (
                  <div
                    key={`${item.type}-${item.title}-${index}`}
                    onClick={() => {
  if (item.type === "Employee") navigate("/employees");
  else if (item.type === "Department") navigate("/departments");
  else if (item.type === "Attendance") navigate("/attendance");
  else if (item.type === "Leave") navigate("/leaves");
  else if (item.type === "Payroll") navigate("/payroll");

  setSearch("");
  setSearchResults([]);
}}
                    className="p-4 border-b border-purple-500/20 hover:bg-purple-600/20 cursor-pointer text-white transition"
                  >
                    <h3 className="font-bold text-lg">{item.title}</h3>
                    <p className="text-purple-300 font-semibold">{item.type}</p>
                    <p className="text-gray-400">{item.desc}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center gap-8 ml-8">
            <div className="relative">
              <Bell
                size={28}
                className="cursor-pointer hover:text-purple-300 transition"
                onClick={() => setShowNotifications(!showNotifications)}
              />
              {unread > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold">
                  {unread}
                </span>
              )}

              {showNotifications && (
                <div className="absolute right-0 top-full mt-3 w-80 bg-gradient-to-b from-slate-900 to-slate-800 shadow-2xl rounded-xl z-[99999] border border-purple-500/30">
                  <h3 className="font-bold text-lg p-4 border-b border-purple-500/20">
                    Notifications
                  </h3>
                  <div className="max-h-72 overflow-y-auto">
                    {notifications?.length === 0 ? (
                      <p className="p-4 text-gray-500">No notifications</p>
                    ) : (
                      notifications.map((n) => (
                        <div
                          key={n._id}
                          onClick={() => navigate("/notifications")}
                          className="p-4 border-b border-purple-500/20 hover:bg-purple-600/20 cursor-pointer transition"
                        >
                          <p className="font-semibold">{n.title}</p>
                          <p className="text-gray-400 text-sm">{n.message}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center gap-5">
              <div
                onClick={() => navigate("/settings")}
                className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition"
              >
                <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold">
                  {(user.name || user.username || user.email || "U")
                    .charAt(0)
                    .toUpperCase()}
                </div>
                <div>
                  <h3 className="font-bold">
                    {user.name || user.username || user.email || "User"}
                  </h3>
                  <p className="text-gray-400 text-sm">HR Admin</p>
                </div>
              </div>

              <button
  onClick={logout}
  className="
    flex
    items-center
    gap-2
    px-4
    py-2
    rounded-lg
    bg-black/20
    text-gray-300
    border
    border-white/10
    hover:bg-red-500
    hover:text-white
    hover:border-red-500
    transition-all
    duration-300
  "
>
  <LogOut size={18} />
  <span className="font-medium">Logout</span>
</button>
            </div>
          </div>
        </div>

        {/* WELCOME BANNER */}
        <div className="mb-6 p-8 rounded-3xl bg-gradient-to-r from-violet-600 via-purple-700 to-fuchsia-600 shadow-2xl text-white">
          <h1 className="text-5xl font-extrabold">
            Welcome back,
            <span className="text-fuchsia-300">
              {" "}
              {user.name || user.username || "Admin"}
            </span>
          </h1>
          <p className="text-gray-200 mt-3 text-lg">
            Here's your organization's performance overview for today.
          </p>
        </div>

        {/* KEY METRICS */}
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <Card
            icon={<Users size={32} />}
            title="Total Employees"
            value={employees?.length || 0}
            subtitle="Active employees"
            trend="+5% from last month"
          />
          <Card
            icon={<Building2 size={32} />}
            title="Departments"
            value={departments?.length || 0}
            subtitle="Active departments"
            trend="All departments active"
          />
          <Card
            icon={<Wallet size={32} />}
            title="Total Payroll"
            value={`₹${(totalPayroll / 1000000).toFixed(1)}M`}
            subtitle="Monthly expenditure"
            trend="+2% from last month"
          />
        </div>

        {/* MAIN CONTENT GRID */}
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          {/* OVERVIEW & STATS */}
          <div className="md:col-span-2 space-y-6">
            {/* QUICK STATS */}
            <div className="bg-black/40 backdrop-blur-xl rounded-3xl border border-purple-500/30 shadow-xl p-6">
              <h2 className="text-xl font-bold text-white mb-6">
                Quick Statistics
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <StatBox
                  icon={<CheckCircle size={24} />}
                  label="Attendance Rate"
                  value={`${attendanceRate}%`}
                  color="from-green-500 to-emerald-600"
                />
                <StatBox
                  icon={<Clock size={24} />}
                  label="Leaves Pending"
                  value={leavesPending}
                  color="from-orange-500 to-yellow-600"
                />
                <StatBox
                  icon={<TrendingUp size={24} />}
                  label="Performance"
                  value={avgPerformance.toFixed(1)}
                  color="from-blue-500 to-cyan-600"
                />
                <StatBox
                  icon={<AlertCircle size={24} />}
                  label="Alerts"
                  value={absentCount}
                  color="from-red-500 to-pink-600"
                />
              </div>
            </div>

            {/* RECENT ACTIVITIES */}
            <div className="bg-black/40 backdrop-blur-xl rounded-3xl border border-purple-500/30 shadow-xl p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-white">
                  Recent Activities
                </h2>
                <button
                  onClick={() => navigate("/notifications")}
                  className="text-purple-400 hover:text-purple-300 flex items-center gap-2 transition"
                >
                  View All <ChevronRight size={18} />
                </button>
              </div>

              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div
                    key={activity.id}
                    className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-purple-500/20 hover:bg-white/10 transition"
                  >
                    <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${
                      activity.status === "success"
                        ? "from-green-500 to-emerald-600"
                        : "from-orange-500 to-yellow-600"
                    } flex items-center justify-center flex-shrink-0`}>
                      <Activity size={20} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-white">
                        {activity.title}
                      </h3>
                      <p className="text-gray-400 text-sm">{activity.desc}</p>
                    </div>
                    <span className="text-gray-500 text-sm whitespace-nowrap">
                      {activity.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* TOP EMPLOYEES */}
            <div className="bg-black/40 backdrop-blur-xl rounded-3xl border border-purple-500/30 shadow-xl p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-white">Top Performers</h2>
                <button
                  onClick={() => navigate("/employees")}
                  className="text-purple-400 hover:text-purple-300 flex items-center gap-2 transition"
                >
                  View All <ChevronRight size={18} />
                </button>
              </div>

              <div className="space-y-3">
                {employees.slice(0, 5).map((emp, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-purple-500/20 hover:bg-white/10 transition cursor-pointer"
                    onClick={() => navigate("/employees")}
                  >
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold">
                        {(emp.name || "E").charAt(0)}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-white">
                          {emp.name || emp.employeeId}
                        </p>
                        <p className="text-gray-400 text-sm">
                          {emp.designation || emp.department}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-purple-300 font-semibold">95%</p>
                      <p className="text-gray-500 text-xs">Performance</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* SIDEBAR - QUICK ACTIONS & ALERTS */}
          <div className="space-y-6">
            {/* QUICK ACTIONS */}
            <div className="bg-black/40 backdrop-blur-xl rounded-3xl border border-purple-500/30 shadow-xl p-6">
                         <div className="space-y-3">
                <ActionButton
                  name="Add Employee"
                  onClick={() => navigate("/employees")}
                  icon={<Users size={18} />}
                />
                <ActionButton
                  name="View Attendance"
                  onClick={() => navigate("/attendance")}
                  icon={<CheckCircle size={18} />}
                />
                <ActionButton
                  name="Leave Requests"
                  onClick={() => navigate("/leaves")}
                  icon={<Calendar size={18} className="text-white" />}
                />
                <ActionButton
                  name="Manage Payroll"
                  onClick={() => navigate("/payroll")}
                  icon={<Wallet size={18} />}
                />
                <ActionButton
                  name="View Reports"
                  onClick={() => navigate("/reports")}
                  icon={<TrendingUp size={18} />}
                />
              </div>
            </div>

            {/* ATTENDANCE BREAKDOWN */}
            <div className="bg-black/40 backdrop-blur-xl rounded-3xl border border-purple-500/30 shadow-xl p-6">
              <h2 className="text-xl font-bold text-white mb-4">
                Attendance Breakdown
              </h2>
              <div className="space-y-4">
                <ProgressItem
                  label={`Present (${presentCount})`}
                  value={attendance.length > 0 ? Math.round((presentCount / attendance.length) * 100) : 0}
                  color="from-green-500 to-emerald-600"
                />
                <ProgressItem
                  label={`Absent (${absentCount})`}
                  value={attendance.length > 0 ? Math.round((absentCount / attendance.length) * 100) : 0}
                  color="from-red-500 to-pink-600"
                />
                <ProgressItem
                  label={`Leave (${leaveCount})`}
                  value={attendance.length > 0 ? Math.round((leaveCount / attendance.length) * 100) : 0}
                  color="from-yellow-500 to-orange-600"
                />
              </div>
            </div>

            {/* UPCOMING EVENTS */}
            <div className="bg-black/40 backdrop-blur-xl rounded-3xl border border-purple-500/30 shadow-xl p-6">
              <h2 className="text-xl font-bold text-white mb-4">
                Upcoming Events
              </h2>
              <div className="space-y-3">
                <EventItem date="Jul 4" event="Team Meeting" color="bg-blue-500" />
                <EventItem
                  date="Jul 10"
                  event="Performance Review"
                  color="bg-purple-500"
                />
                <EventItem
                  date="Jul 15"
                  event="Annual Outing"
                  color="bg-green-500"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// CARD COMPONENT
function Card({ icon, title, value, subtitle, trend }) {
  return (
    <div className="bg-black/40 backdrop-blur-xl border border-purple-500/30 rounded-3xl p-6 flex gap-5 items-start shadow-xl hover:shadow-purple-500/30 hover:scale-[1.02] transition">
      <div className="bg-gradient-to-r from-violet-500 to-fuchsia-500 p-4 rounded-full text-white">
        {icon}
      </div>
      <div className="flex-1">
        <p className="text-gray-400 text-sm">{title}</p>
        <h1 className="text-4xl font-bold text-white mt-2">{value}</h1>
        <p className="text-gray-500 text-xs mt-2">{subtitle}</p>
        <p className="text-green-400 text-xs mt-1">{trend}</p>
      </div>
    </div>
  );
}

// STAT BOX COMPONENT
function StatBox({ icon, label, value, color }) {
  return (
    <div className="p-4 rounded-2xl bg-gradient-to-r bg-white/5 border border-purple-500/20 hover:bg-white/10 transition">
      <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${color} flex items-center justify-center text-white mb-2`}>
        {icon}
      </div>
      <p className="text-gray-400 text-xs">{label}</p>
      <p className="text-white font-bold text-lg mt-1">{value}</p>
    </div>
  );
}

// ACTION BUTTON COMPONENT
function ActionButton({ name, onClick, icon }) {
  return (
    <button
      onClick={onClick}
      className="w-full bg-gradient-to-r from-violet-600 to-purple-800 rounded-2xl p-4 cursor-pointer flex justify-between items-center text-white shadow-lg hover:scale-105 hover:shadow-purple-500/50 transition"
    >
      <div className="flex items-center gap-2">
        {icon}
        <span className="font-semibold">{name}</span>
      </div>
      <ChevronRight size={18} />
    </button>
  );
}

// PROGRESS ITEM COMPONENT
function ProgressItem({ label, value, color }) {
  return (
    <div>
      <div className="flex justify-between mb-2">
        <span className="text-gray-300 text-sm">{label}</span>
        <span className="text-white font-bold">{value}%</span>
      </div>
      <div className="bg-white/10 rounded-full h-3 overflow-hidden border border-purple-500/20">
        <div
          className={`bg-gradient-to-r ${color} h-3 rounded-full transition-all`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

// EVENT ITEM COMPONENT
function EventItem({ date, event, color }) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-purple-500/20 hover:bg-white/10 transition">
      <div className={`${color} text-white rounded-lg px-3 py-1 text-xs font-bold`}>
        {date}
      </div>
      <span className="text-gray-300 text-sm">{event}</span>
    </div>
  );
}

export default Dashboard;
