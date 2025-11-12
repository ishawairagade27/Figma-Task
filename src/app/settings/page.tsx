"use client";
import { Save, Bell, Lock, Globe, Palette, Database } from "lucide-react";
import { useState } from "react";

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
    weeklyReports: true,
    twoFactorAuth: false,
    language: "en",
    theme: "light",
    timezone: "UTC",
  });

  const handleToggle = (key: keyof typeof settings) => {
    if (typeof settings[key] === "boolean") {
      setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
    }
  };

  return (
    <div className="container-app container-pad py-8 space-y-8">
      <div className="page-header">
        <h1 className="h1 mb-2">Settings</h1>
        <p>Manage your account settings and preferences</p>
      </div>

      {/* Notifications */}
      <div className="card">
        <div className="flex items-center gap-3 mb-6">
          <Bell size={20} className="text-blue-500" />
          <h2 className="text-xl font-extrabold">Notifications</h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between py-3 border-b border-gray-100">
            <div>
              <div className="font-semibold text-[#111827]">Email Notifications</div>
              <div className="text-sm text-[#6B7280]">Receive email updates about your account</div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.emailNotifications}
                onChange={() => handleToggle("emailNotifications")}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
            </label>
          </div>
          <div className="flex items-center justify-between py-3 border-b border-gray-100">
            <div>
              <div className="font-semibold text-[#111827]">SMS Notifications</div>
              <div className="text-sm text-[#6B7280]">Receive SMS alerts for important updates</div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.smsNotifications}
                onChange={() => handleToggle("smsNotifications")}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
            </label>
          </div>
          <div className="flex items-center justify-between py-3">
            <div>
              <div className="font-semibold text-[#111827]">Weekly Reports</div>
              <div className="text-sm text-[#6B7280]">Get weekly summary reports via email</div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.weeklyReports}
                onChange={() => handleToggle("weeklyReports")}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
            </label>
          </div>
        </div>
      </div>

      {/* Security */}
      <div className="card">
        <div className="flex items-center gap-3 mb-6">
          <Lock size={20} className="text-blue-500" />
          <h2 className="text-xl font-extrabold">Security</h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between py-3 border-b border-gray-100">
            <div>
              <div className="font-semibold text-[#111827]">Two-Factor Authentication</div>
              <div className="text-sm text-[#6B7280]">Add an extra layer of security to your account</div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.twoFactorAuth}
                onChange={() => handleToggle("twoFactorAuth")}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
            </label>
          </div>
          <div className="pt-3">
            <button className="btn-soft">Change Password</button>
          </div>
        </div>
      </div>

      {/* Preferences */}
      <div className="card">
        <div className="flex items-center gap-3 mb-6">
          <Globe size={20} className="text-blue-500" />
          <h2 className="text-xl font-extrabold">Preferences</h2>
        </div>
        <div className="space-y-4">
          <div className="flex flex-col gap-2">
            <label className="field-label">Language</label>
            <select
              className="input"
              value={settings.language}
              onChange={(e) => setSettings({ ...settings, language: e.target.value })}
            >
              <option value="en">English</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
              <option value="de">German</option>
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label className="field-label">Theme</label>
            <select
              className="input"
              value={settings.theme}
              onChange={(e) => setSettings({ ...settings, theme: e.target.value })}
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="auto">Auto</option>
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label className="field-label">Timezone</label>
            <select
              className="input"
              value={settings.timezone}
              onChange={(e) => setSettings({ ...settings, timezone: e.target.value })}
            >
              <option value="UTC">UTC</option>
              <option value="EST">Eastern Time</option>
              <option value="PST">Pacific Time</option>
              <option value="GMT">GMT</option>
            </select>
          </div>
        </div>
      </div>

      {/* Data Management */}
      <div className="card">
        <div className="flex items-center gap-3 mb-6">
          <Database size={20} className="text-blue-500" />
          <h2 className="text-xl font-extrabold">Data Management</h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between py-3 border-b border-gray-100">
            <div>
              <div className="font-semibold text-[#111827]">Export Data</div>
              <div className="text-sm text-[#6B7280]">Download all your data in JSON format</div>
            </div>
            <button className="btn-soft">Export</button>
          </div>
          <div className="flex items-center justify-between py-3">
            <div>
              <div className="font-semibold text-red-600">Delete Account</div>
              <div className="text-sm text-[#6B7280]">Permanently delete your account and all data</div>
            </div>
            <button className="btn-soft text-red-600 border-red-200 hover:bg-red-50">
              Delete
            </button>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button className="btn-blue">
          <Save size={16} />
          Save Changes
        </button>
      </div>
    </div>
  );
}
