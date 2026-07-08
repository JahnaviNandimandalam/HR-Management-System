import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import showToast from "../utils/toast";
function LeavePolicies() {
  const [form, setForm] = useState({
    casualLeave: 10,
    sickLeave: 10,
    annualLeave: 15,
    emergencyLeave: 5,
  });
  useEffect(() => {
  fetchPolicy();
}, []);

const fetchPolicy = async () => {
  try {
    const res = await axios.get("http://localhost:5000/api/leavepolicy");

    if (res.data) {
      setForm({
        casualLeave: res.data.casualLeave,
        sickLeave: res.data.sickLeave,
        annualLeave: res.data.annualLeave,
        emergencyLeave: res.data.emergencyLeave,
      });
    }
  } catch (error) {
    console.log(error);
  }
};
const savePolicy = async () => {
  try {
    await axios.post(
      "http://localhost:5000/api/leavepolicy/save",
      form
    );

    showToast("Leave policy saved successfully", "success");
  } catch (error) {
    console.log(error);
    showToast("Failed to save leave policy", "error");
  }
};
  return (
    <div className="h-screen bg-gradient-to-br from-black via-purple-950 to-violet-900 text-white flex">
      <Sidebar />

      <div className="flex-1 ml-64 p-8 overflow-y-auto">
        <h1 className="text-5xl font-bold mb-2">Leave Policies</h1>

        <p className="text-gray-400 mb-8">
          Manage employee leave allocations.
        </p>

        <div className="bg-black/40 backdrop-blur-xl border border-purple-500/30 rounded-3xl p-8">
          <h2 className="text-3xl font-bold mb-6">
            Leave Allocation
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block mb-2">Casual Leave</label>
              <input
  type="number"
  value={form.sickLeave}
  onChange={(e) =>
    setForm({
      ...form,
      sickLeave: Number(e.target.value),
    })
  }
  className="w-full p-4 rounded-xl bg-black/50 border border-purple-500/30"
/>
            </div>

            <div>
              <label className="block mb-2">Sick Leave</label>
              <input
  type="number"
  value={form.casualLeave}
  onChange={(e) =>
    setForm({
      ...form,
      casualLeave: Number(e.target.value),
    })
  }
  className="w-full p-4 rounded-xl bg-black/50 border border-purple-500/30"
/>
            </div>

            <div>
              <label className="block mb-2">Annual Leave</label>
              <input
  type="number"
  value={form.annualLeave}
  onChange={(e) =>
    setForm({
      ...form,
      annualLeave: Number(e.target.value),
    })
  }
  className="w-full p-4 rounded-xl bg-black/50 border border-purple-500/30"
/>
            </div>

            <div>
              <label className="block mb-2">Emergency Leave</label>
              <input
  type="number"
  value={form.emergencyLeave}
  onChange={(e) =>
    setForm({
      ...form,
      emergencyLeave: Number(e.target.value),
    })
  }
  className="w-full p-4 rounded-xl bg-black/50 border border-purple-500/30"
/>
            </div>
          </div>

          <button
  onClick={savePolicy}
  className="mt-8 px-8 py-3 bg-gradient-to-r from-violet-600 to-purple-700 rounded-xl font-bold hover:scale-105 transition"
>
  Save Changes
</button>
        </div>
      </div>
    </div>
  );
}

export default LeavePolicies;