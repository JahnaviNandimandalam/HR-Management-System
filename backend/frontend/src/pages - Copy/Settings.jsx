import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import { Building2, Phone, UserRound, Save, ShieldCheck } from "lucide-react";

export default function Settings() {
  const [form, setForm] = useState({
    companyName: "",
    hrName: "",
    phone: "",
  });
  const [saved, setSaved] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/settings");
        if (res.data) {
          setForm({
            companyName: res.data.companyName || "",
            hrName: res.data.hrName || "",
            phone: res.data.phone || "",
          });
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchSettings();
  }, []);

  const saveSettings = async () => {
    try {
      const payload = {
        companyName: form.companyName,
        hrName: form.hrName,
        phone: form.phone,
      };
      await axios.post("http://localhost:5000/api/settings/add", payload);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="h-screen overflow-hidden bg-gradient-to-br from-black via-purple-950 to-violet-900 text-white flex">
      <Sidebar />

      <div className="flex-1 ml-64 overflow-y-auto p-6">
        <div className="mb-8">
          <h1 className="text-5xl font-bold">Settings</h1>
          <p className="text-gray-400 mt-2">Configure company profile and HR contact details.</p>
        </div>

        <div className="grid xl:grid-cols-[1.2fr_0.8fr] gap-6">
          <div className="bg-black/40 border border-purple-500/30 rounded-3xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-2xl bg-gradient-to-r from-violet-600 to-purple-700">
                <Building2 size={22} />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Company Profile</h2>
                <p className="text-gray-400 text-sm">Keep your HR details up to date.</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <label className="md:col-span-2">
                <span className="text-sm text-gray-400">Company Name</span>
                <input
                  value={form.companyName}
                  onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                  className="mt-2 w-full border border-purple-500/30 bg-black/40 p-4 rounded-2xl text-white"
                  placeholder="Enter company name"
                />
              </label>
              <label>
                <span className="text-sm text-gray-400">HR Name</span>
                <input
                  value={form.hrName}
                  onChange={(e) => setForm({ ...form, hrName: e.target.value })}
                  className="mt-2 w-full border border-purple-500/30 bg-black/40 p-4 rounded-2xl text-white"
                  placeholder="HR manager name"
                />
              </label>
              <label>
                <span className="text-sm text-gray-400">Phone</span>
                <input
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="mt-2 w-full border border-purple-500/30 bg-black/40 p-4 rounded-2xl text-white"
                  placeholder="Phone number"
                />
              </label>
              
            </div>

            <button
              onClick={saveSettings}
              className="mt-6 flex items-center gap-2 bg-gradient-to-r from-violet-600 to-purple-700 px-6 py-3 rounded-2xl font-semibold"
            >
              <Save size={18} />
              Save Settings
            </button>
            {saved && <p className="mt-3 text-green-400">Settings saved successfully.</p>}
          </div>

          <div className="space-y-6">
            <div className="bg-black/40 border border-purple-500/30 rounded-3xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-green-600">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Security</h3>
                  <p className="text-gray-400 text-sm">HR admin controls</p>
                </div>
              </div>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li>• Two-factor authentication enabled</li>
                <li>• Role-based access for admins</li>
                <li>• Audit logs maintained</li>
              </ul>
            </div>

            <div className="bg-black/40 border border-purple-500/30 rounded-3xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600">
                  <UserRound size={20} />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Quick Contacts</h3>
                  <p className="text-gray-400 text-sm">HR support details</p>
                </div>
              </div>
              <div className="space-y-3 text-sm text-gray-300">
                <div className="flex items-center gap-2"><Phone size={16} className="text-purple-400" /> {form.phone || "No phone set"}</div>
              </div>
            </div>
            <div className="bg-black/40 border border-purple-500/30 rounded-3xl p-6 mt-6">
  <h3 className="text-xl font-bold mb-2">📋 Leave Policies</h3>

  <p className="text-gray-400 mb-4">
    Manage company leave policies.
  </p>

  <button
  onClick={() => navigate("/settings/leave-policies")}
  className="bg-gradient-to-r from-violet-600 to-purple-700 px-5 py-2 rounded-xl"
>
  Manage
</button>
</div>
          </div>
        </div>
      </div>
    </div>
    
  );
}