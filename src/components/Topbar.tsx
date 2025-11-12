"use client";
import { useState } from "react";
import { Search, X } from "lucide-react";

export default function Topbar() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="sticky top-0 z-40">
      <div className="topbar">
        {/* Search */}
        <div className="relative w-[400px]">
          <input
            type="text"
            placeholder="Search clients, leads, reports..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input pr-10"
          />
          <Search
            className="search-icon"
            size={20}
            style={{ display: searchQuery ? "none" : "block" }}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-12 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center rounded-full hover:bg-gray-200 transition-colors"
              aria-label="Clear search"
            >
              <X size={14} className="text-gray-500" />
            </button>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 topbar-actions">
          <button className="chip chip-ghost">Subscription</button>
          <button className="chip chip-primary chip-export">
            Export
            <svg className="dl-icon" width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 3v12M12 15l-4-4M12 15l4-4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M5 19h14" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
          <button className="chip chip-ghost">
            Date
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="5" width="18" height="16" rx="2" stroke="#111827" strokeWidth="2"/>
              <path d="M8 3v4M16 3v4M3 10h18" stroke="#111827" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
          <div className="avatar-10">
            <img
              src="/Isha.jpg"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
