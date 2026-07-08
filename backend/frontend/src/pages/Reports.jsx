import React, { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import { Briefcase, CalendarDays, Users, Wallet } from "lucide-react";

export default function Reports() {
  const [stats, setStats] = useState({
    employees: 0,
    leaves: 0,
    pendingLeaves: 0,
    payrollRecords: 0,
    monthlyPayroll: 0,
  });
  const [recentActivity, setRecentActivity] = useState([]);
  const [loadingReport, setLoadingReport] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);
  const [showReportModal, setShowReportModal] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [employeesRes, leavesRes, payrollRes] = await Promise.all([
          axios.get("http://localhost:5000/api/employees"),
          axios.get("http://localhost:5000/api/leaves"),
          axios.get("http://localhost:5000/api/payroll"),
        ]);

        const employees = employeesRes.data || [];
        const leaves = leavesRes.data || [];
        const payroll = payrollRes.data || [];

        setStats({
          employees: employees.length,
          leaves: leaves.length,
          pendingLeaves: leaves.filter((leave) => leave.status === "Pending").length,
          payrollRecords: payroll.length,
          monthlyPayroll: payroll.reduce((sum, item) => sum + Number(item.netSalary || 0), 0),
        });

        const activity = [
          ...leaves.slice(0, 3).map((leave) => ({
            title: `${leave.employeeName} requested ${leave.leaveType}`,
            detail: `${leave.status} • ${leave.department}`,
            color: "from-fuchsia-500 to-purple-600",
          })),
          ...payroll.slice(0, 3).map((item) => ({
            title: `${item.employeeName} payroll updated`,
            detail: `${item.month || "Current month"} • ₹${Number(item.netSalary || 0).toLocaleString()}`,
            color: "from-violet-500 to-indigo-600",
          })),
        ].slice(0, 6);

        setRecentActivity(activity);
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, []);

  const fetchReportData = async (type) => {
    setLoadingReport(true);
    try {
      if (type === "employees") {
        const res = await axios.get("http://localhost:5000/api/employees");
        return res.data || [];
      }
      if (type === "leaves") {
        const res = await axios.get("http://localhost:5000/api/leaves");
        return res.data || [];
      }
      const res = await axios.get("http://localhost:5000/api/payroll");
      return res.data || [];
    } catch (err) {
      console.error(err);
      return [];
    } finally {
      setLoadingReport(false);
    }
  };

  const viewReport = async (type) => {
    const data = await fetchReportData(type);
    setSelectedReport({ type, data });
    setShowReportModal(true);
  };

  const downloadReport = async (type) => {
    const data = await fetchReportData(type);
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${type}-report.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    // Also open in a new tab so the report is viewable immediately in browser
    // (some browsers may still download depending on user settings)
    try {
      window.open(url, "_blank");
    } catch (e) {
      // ignore
    }
    // Revoke after a short delay so the new tab can load the blob
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  };

  const openReport = async (type) => {
    const data = await fetchReportData(type);
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    // Open in new tab so browser displays the content instead of saving to disk
    window.open(url, "_blank");
    // Note: do not revoke URL immediately because some browsers need it
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  };

  return (
    <div className="h-screen overflow-hidden bg-gradient-to-br from-black via-purple-950 to-violet-900 text-white flex">
      <Sidebar />

      <div className="flex-1 ml-64 overflow-y-auto p-6">
        <div className="mb-8">
          <h1 className="text-5xl font-bold">Reports</h1>
          <p className="text-gray-400 mt-2">Live HR insights from employees, leaves, and payroll.</p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
          <StatCard title="Employees" value={stats.employees} icon={<Users />} color="from-fuchsia-500 to-purple-600" />
          <StatCard title="Leave Requests" value={stats.leaves} icon={<CalendarDays className="text-white" />} color="from-violet-500 to-indigo-600" />
          <StatCard title="Pending Leave" value={stats.pendingLeaves} icon={<Briefcase />} color="from-amber-500 to-orange-600" />
          <StatCard title="Payroll Total" value={`₹${stats.monthlyPayroll.toLocaleString()}`} icon={<Wallet />} color="from-emerald-500 to-green-600" />
        </div>

        <div className="grid xl:grid-cols-[1.3fr_0.7fr] gap-6">
          <div className="bg-black/40 border border-purple-500/30 rounded-3xl p-6">
            <h2 className="text-2xl font-bold mb-4">Operational Summary</h2>
            <div className="space-y-4">
              <SummaryRow label="Active employees" value={stats.employees} />
              <SummaryRow label="Open leave requests" value={stats.pendingLeaves} />
              <SummaryRow label="Payroll entries" value={stats.payrollRecords} />
              <SummaryRow label="Monthly salary footprint" value={`₹${stats.monthlyPayroll.toLocaleString()}`} />
            </div>

            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-3">Saved Reports</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-2xl border border-purple-500/20 bg-white/5 p-3">
                  <div>
                    <p className="font-semibold">Employees Report</p>
                    <p className="text-sm text-gray-400">List of all employees</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => viewReport('employees')} className="px-3 py-1 bg-transparent border border-purple-500/40 rounded">View</button>
                    <button onClick={() => openReport('employees')} className="px-3 py-1 bg-transparent border border-purple-500/40 rounded">Open</button>
                    <button onClick={() => downloadReport('employees')} className="px-3 py-1 bg-gradient-to-r from-violet-600 to-purple-700 rounded text-sm">Download</button>
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-purple-500/20 bg-white/5 p-3">
                  <div>
                    <p className="font-semibold">Leaves Report</p>
                    <p className="text-sm text-gray-400">All leave requests and statuses</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => viewReport('leaves')} className="px-3 py-1 bg-transparent border border-purple-500/40 rounded">View</button>
                    <button onClick={() => openReport('leaves')} className="px-3 py-1 bg-transparent border border-purple-500/40 rounded">Open</button>
                    <button onClick={() => downloadReport('leaves')} className="px-3 py-1 bg-gradient-to-r from-violet-600 to-purple-700 rounded text-sm">Download</button>
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-purple-500/20 bg-white/5 p-3">
                  <div>
                    <p className="font-semibold">Payroll Report</p>
                    <p className="text-sm text-gray-400">Payroll entries and totals</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => viewReport('payroll')} className="px-3 py-1 bg-transparent border border-purple-500/40 rounded">View</button>
                    <button onClick={() => openReport('payroll')} className="px-3 py-1 bg-transparent border border-purple-500/40 rounded">Open</button>
                    <button onClick={() => downloadReport('payroll')} className="px-3 py-1 bg-gradient-to-r from-violet-600 to-purple-700 rounded text-sm">Download</button>
                  </div>
                  {showReportModal && selectedReport && (
                    <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-6">
                      <div className="w-full max-w-3xl bg-black/80 border border-purple-500/40 rounded-2xl p-6 text-white">
                        <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-bold">{selectedReport.type} Report</h3>
                        <div className="flex items-center gap-2">
                          <button onClick={() => openReport(selectedReport.type)} className="px-3 py-1 bg-transparent border border-purple-500/40 rounded">Open</button>
                          <button onClick={() => downloadReport(selectedReport.type)} className="px-3 py-1 bg-gradient-to-r from-violet-600 to-purple-700 rounded text-sm">Download</button>
                          <button onClick={() => setShowReportModal(false)} className="px-3 py-1 bg-transparent border border-purple-500/40 rounded">Close</button>
                        </div>
                      </div>
                        <div className="max-h-[60vh] overflow-auto bg-black/50 p-4 rounded">
                          <pre className="text-sm whitespace-pre-wrap">{JSON.stringify(selectedReport.data, null, 2)}</pre>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-black/40 border border-purple-500/30 rounded-3xl p-6">
            <h2 className="text-2xl font-bold mb-4">Recent Activity</h2>
            <div className="space-y-3">
              {recentActivity.length === 0 ? (
                <p className="text-gray-400">No recent activity yet.</p>
              ) : recentActivity.map((item, index) => (
                <div key={index} className="rounded-2xl border border-purple-500/20 bg-white/5 p-3">
                  <div className={`h-2 w-20 rounded-full bg-gradient-to-r ${item.color} mb-2`} />
                  <p className="font-semibold">{item.title}</p>
                  <p className="text-sm text-gray-400">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, color }) {
  return (
    <div className="bg-black/40 border border-purple-500/30 rounded-3xl p-5 flex items-center gap-4">
      <div className={`p-3 rounded-2xl bg-gradient-to-r ${color}`}>
        {icon}
      </div>
      <div>
        <p className="text-gray-400">{title}</p>
        <h3 className="text-2xl font-bold">{value}</h3>
      </div>
    </div>
  );
}

function SummaryRow({ label, value }) {
  return (
    <div className="flex justify-between items-center border-b border-white/10 pb-3">
      <span className="text-gray-400">{label}</span>
      <span className="font-semibold text-white">{value}</span>
    </div>
  );
}