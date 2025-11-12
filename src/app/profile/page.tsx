"use client";
import { Camera, Save, Mail, Phone, MapPin, Calendar, Briefcase } from "lucide-react";
import { useState } from "react";

export default function ProfilePage() {
  const [profile, setProfile] = useState({
    name: "Isha Wairagade",
    email: "ishawairagade@gmail.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    jobTitle: "Software Engineer",
    department: "Engineering",
    joinDate: "2023-01-15",
    bio: "Passionate software engineer with expertise in modern web technologies.",
  });

  return (
    <div className="container-app container-pad py-8 space-y-8">
      <div className="page-header">
        <h1 className="h1 mb-2">Profile</h1>
        <p>Manage your personal information and preferences</p>
      </div>

      {/* Profile Header */}
      <div className="card">
        <div className="flex items-start gap-6">
          <div className="relative">
            <div className="w-32 h-32 rounded-2xl overflow-hidden border-4 border-white shadow-lg">
              <img
                src="/Isha.jpg"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
            <button className="absolute bottom-0 right-0 w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center shadow-lg hover:bg-blue-600 transition-colors">
              <Camera size={18} className="text-white" />
            </button>
          </div>
          <div className="flex-1">
            <h2 className="text-3xl font-extrabold text-[#111827] mb-2">{profile.name}</h2>
            <p className="text-lg text-[#6B7280] mb-4">{profile.jobTitle}</p>
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-2 text-[#6B7280]">
                <Mail size={16} />
                {profile.email}
              </div>
              <div className="flex items-center gap-2 text-[#6B7280]">
                <Phone size={16} />
                {profile.phone}
              </div>
              <div className="flex items-center gap-2 text-[#6B7280]">
                <MapPin size={16} />
                {profile.location}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Personal Information */}
      <div className="card">
        <h2 className="text-xl font-extrabold mb-6">Personal Information</h2>
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label className="field-label">Full Name</label>
            <input
              type="text"
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              className="input"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="field-label">Email</label>
            <input
              type="email"
              value={profile.email}
              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              className="input"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="field-label">Phone</label>
            <input
              type="tel"
              value={profile.phone}
              onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
              className="input"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="field-label">Location</label>
            <input
              type="text"
              value={profile.location}
              onChange={(e) => setProfile({ ...profile, location: e.target.value })}
              className="input"
            />
          </div>
          <div className="flex flex-col gap-2 md:col-span-2">
            <label className="field-label">Bio</label>
            <textarea
              value={profile.bio}
              onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
              className="input min-h-[100px] resize-none"
              rows={4}
            />
          </div>
        </div>
      </div>

      {/* Work Information */}
      <div className="card">
        <h2 className="text-xl font-extrabold mb-6">Work Information</h2>
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label className="field-label">Job Title</label>
            <input
              type="text"
              value={profile.jobTitle}
              onChange={(e) => setProfile({ ...profile, jobTitle: e.target.value })}
              className="input"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="field-label">Department</label>
            <input
              type="text"
              value={profile.department}
              onChange={(e) => setProfile({ ...profile, department: e.target.value })}
              className="input"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="field-label">Join Date</label>
            <div className="flex items-center gap-2">
              <Calendar size={18} className="text-[#6B7280]" />
              <input
                type="date"
                value={profile.joinDate}
                onChange={(e) => setProfile({ ...profile, joinDate: e.target.value })}
                className="input"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Activity Summary */}
      <div className="grid gap-6 grid-cols-1 md:grid-cols-3">
        <div className="card">
          <div className="flex items-center gap-3 mb-3">
            <Briefcase size={20} className="text-blue-500" />
            <div className="text-sm text-[#6B7280]">Projects</div>
          </div>
          <div className="text-3xl font-extrabold text-[#111827]">24</div>
          <div className="text-sm text-[#6B7280] mt-1">Active projects</div>
        </div>
        <div className="card">
          <div className="flex items-center gap-3 mb-3">
            <Mail size={20} className="text-green-500" />
            <div className="text-sm text-[#6B7280]">Tasks Completed</div>
          </div>
          <div className="text-3xl font-extrabold text-[#111827]">156</div>
          <div className="text-sm text-[#6B7280] mt-1">This month</div>
        </div>
        <div className="card">
          <div className="flex items-center gap-3 mb-3">
            <Calendar size={20} className="text-purple-500" />
            <div className="text-sm text-[#6B7280]">Member Since</div>
          </div>
          <div className="text-3xl font-extrabold text-[#111827]">2023</div>
          <div className="text-sm text-[#6B7280] mt-1">1+ years</div>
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
