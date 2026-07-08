import {Bell, Search, User} from "lucide-react";
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Header(){
	const [query, setQuery] = useState("");
	const [results, setResults] = useState([]);
	const [showResults, setShowResults] = useState(false);
	const [notifications, setNotifications] = useState([]);
	const [showNotifications, setShowNotifications] = useState(false);
	const [unread, setUnread] = useState(0);
	const [user, setUser] = useState({});
	const [showProfileMenu, setShowProfileMenu] = useState(false);
	const navigate = useNavigate();

	useEffect(() => {
		const savedUser = JSON.parse(localStorage.getItem("user") || "null");
		if (savedUser) {
			setUser(savedUser);
		}
		fetchNotifications();
	}, []);

	const fetchNotifications = async () => {
		try {
			const res = await axios.get("http://localhost:5000/api/notifications");
			setNotifications(res.data || []);
			setUnread((res.data || []).filter(n => !n.read).length);
		} catch (err) {
			console.log(err);
		}
	};

	const handleSearch = async (e) => {
		if (e && e.key && e.key !== "Enter") return;
		const q = query.trim();
		if (!q) return;

		try {
			const [empRes, depRes, leaveRes, payrollRes] = await Promise.all([
				axios.get("http://localhost:5000/api/employees"),
				axios.get("http://localhost:5000/api/departments"),
				axios.get("http://localhost:5000/api/leaves"),
				axios.get("http://localhost:5000/api/payroll"),
			]);

			const employees = (empRes.data || []).filter(emp =>
				(emp.name || "").toLowerCase().includes(q.toLowerCase()) ||
				(emp.employeeId || "").toLowerCase().includes(q.toLowerCase())
			).map(emp => ({ type: 'Employee', title: emp.name || emp.employeeId, desc: emp.department || '', link: '/employees' }));

			const departments = (depRes.data || []).filter(dep =>
				(dep.name || "").toLowerCase().includes(q.toLowerCase())
			).map(dep => ({ type: 'Department', title: dep.name, desc: 'Department', link: '/departments' }));

			const leaves = (leaveRes.data || []).filter(lv =>
				(lv.employeeName || "").toLowerCase().includes(q.toLowerCase()) ||
				(lv.leaveType || "").toLowerCase().includes(q.toLowerCase())
			).map(lv => ({ type: 'Leave', title: lv.employeeName, desc: lv.leaveType, link: '/leaves' }));

			const payroll = (payrollRes.data || []).filter(p =>
				(p.employeeName || "").toLowerCase().includes(q.toLowerCase())
			).map(p => ({ type: 'Payroll', title: p.employeeName, desc: p.month || '', link: '/payroll' }));

			const merged = [...employees, ...departments, ...leaves, ...payroll];
			setResults(merged.slice(0, 10));
			setShowResults(true);
		} catch (err) {
			console.log(err);
		}
	};

	const markAsRead = async (id) => {
		try {
			await axios.put(`http://localhost:5000/api/notifications/read/${id}`);
			setNotifications(prev => prev.map(n => n._id === id ? { ...n, read: true } : n));
			setUnread(prev => Math.max(0, prev - 1));
		} catch (err) {
			console.log(err);
		}
	};

	const deleteNotification = async (id) => {
		try {
			await axios.delete(`http://localhost:5000/api/notifications/${id}`);
			setNotifications(prev => prev.filter(n => n._id !== id));
		} catch (err) {
			console.log(err);
		}
	};

	const logout = () => {
		localStorage.removeItem("user");
		navigate("/login");
	};

	return (
		<div className="bg-white shadow-sm px-8 py-5 flex justify-between items-center">
			<div>
				<h1 className="text-2xl font-bold text-slate-900">Employee Dashboard</h1>
				<p className="text-gray-500">Manage your workplace easily</p>
			</div>

			<div className="flex items-center gap-5">
				<div className="relative">
					<div className="flex items-center bg-gray-100 rounded-xl px-4 py-2">
						<Search size={18} className="cursor-pointer" onClick={() => handleSearch()} />
						<input
							className="bg-transparent outline-none ml-2"
							placeholder="Search"
							value={query}
							onChange={(e) => setQuery(e.target.value)}
							onKeyDown={handleSearch}
							onFocus={() => { if (results.length) setShowResults(true); }}
						/>
					</div>

					{showResults && results.length > 0 && (
						<div className="absolute right-0 mt-2 w-96 bg-white rounded-xl shadow-lg z-50 border">
							{results.map((r, idx) => (
								<div key={idx} className="p-3 hover:bg-gray-100 cursor-pointer" onClick={() => { navigate(r.link); setShowResults(false); setQuery(''); }}>
									<div className="flex justify-between items-center">
										<div>
											<div className="font-semibold">{r.title}</div>
											<div className="text-sm text-gray-500">{r.type} • {r.desc}</div>
										</div>
									</div>
								</div>
							))}
						</div>
					)}
				</div>

				<div className="relative">
					<Bell className="text-gray-600 cursor-pointer" onClick={() => { setShowNotifications(!showNotifications); if (!showNotifications) fetchNotifications(); }} />
					{unread > 0 && <span className="absolute -top-2 -right-2 bg-red-500 text-white w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold">{unread}</span>}

					{showNotifications && (
						<div className="absolute right-0 top-full mt-3 w-80 bg-white shadow-lg rounded-xl z-50 border">
							<h3 className="font-bold text-lg p-4 border-b">Notifications</h3>
							<div className="max-h-64 overflow-y-auto">
								{notifications.length === 0 ? (
									<p className="p-4 text-gray-500">No notifications</p>
								) : (
									notifications.slice(0, 8).map(n => (
										<div key={n._id} className={`p-3 border-b ${n.read ? '' : 'bg-gray-50'}`}>
											<div className="flex justify-between">
												<div className="cursor-pointer" onClick={() => { if (!n.read) markAsRead(n._id); navigate('/notifications'); setShowNotifications(false); }}>{n.title}
													<div className="text-sm text-gray-500">{n.message}</div>
												</div>
												<div className="flex flex-col items-end">
													<button className="text-sm text-red-500" onClick={() => deleteNotification(n._id)}>Delete</button>
												</div>
											</div>
										</div>
								))
								)}
							</div>
						</div>
					)}
				</div>

				<div className="relative">
					<button type="button" className="flex items-center gap-3 bg-slate-900 text-white rounded-full px-3 py-2" onClick={() => setShowProfileMenu(prev => !prev)}>
						<div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-sm font-bold uppercase">{(user.name || user.email || 'U').charAt(0)}</div>
						<div className="text-left">
							<p className="font-semibold">{user.name || user.email || 'User'}</p>
							<p className="text-xs text-gray-300">Profile</p>
						</div>
					</button>

					{showProfileMenu && (
						<div className="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-lg z-50 border overflow-hidden">
							<div className="p-4 border-b">
								<p className="font-semibold text-slate-900">{user.name || 'User'}</p>
								<p className="text-sm text-gray-500">{user.email || 'No email'}</p>
							</div>
							<button className="w-full text-left px-4 py-3 hover:bg-gray-50" onClick={() => { navigate('/profile'); setShowProfileMenu(false); }}>
								View profile
							</button>
							<button className="w-full text-left px-4 py-3 hover:bg-gray-50 text-red-600" onClick={logout}>
								Logout
							</button>
						</div>
					)}
				</div>
			</div>
		</div>
	)
}

export default Header;

