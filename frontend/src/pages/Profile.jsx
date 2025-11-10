import React, { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setProfiles, selectProfiles } from "../store/profilesSlice";
import { createProfile, getProfiles } from "../api/api";
import { toast } from "react-toastify";

const Profile = ({ selectedProfiles, setSelectedProfiles }) => {
  const dispatch = useDispatch();
  const allProfiles = useSelector(selectProfiles) || [];

  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [newProfile, setNewProfile] = useState("");
  const dropdownRef = useRef();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleDropdown = (e) => {
    e.stopPropagation();
    setOpen((prev) => !prev);
  };

  const handleProfileSelect = (profile) => {
    setSelectedProfiles((prev) => {
      const exists = prev.some((p) => p._id === profile._id);
      return exists
        ? prev.filter((p) => p._id !== profile._id)
        : [...prev, profile];
    });
  };

  const handleAddProfile = async (e) => {
    e.stopPropagation();
    if (!newProfile.trim()) return;

    try {
      const created = await createProfile(newProfile);
      const profilesData = await getProfiles();
      dispatch(setProfiles(profilesData));
      setNewProfile("");
      toast.success("Profile created successfully");
    } catch (err) {
      console.error("Error creating profile:", err);
      toast.error("Failed to create profile");
    }
  };

  const filtered = allProfiles.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="mb-1 relative" ref={dropdownRef}>
      <label className="block text-sm font-medium mb-1">Profiles</label>

      <div
        onClick={toggleDropdown}
        className="w-full border border-gray-300 bg-gray-100 rounded-md p-2 cursor-pointer flex justify-between items-center"
      >
        <div>
          {selectedProfiles?.length
            ? `${selectedProfiles.length} profile(s) selected`
            : "Select profiles"}
        </div>
        <div className="text-gray-500">{open ? "▲" : "▼"}</div>
      </div>

      {open && (
        <div
          className="absolute z-20 w-1/2 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg p-2"
          onClick={(e) => e.stopPropagation()} 
        >
          {/* Search */}
          <input
            type="text"
            placeholder="Search profiles..."
            className="w-full p-2 mb-2 border border-gray-300 rounded-md text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onClick={(e) => e.stopPropagation()} // stop click-through
          />

          {/* Profile list */}
          <div className="max-h-40 overflow-y-auto">
            {filtered.map((profile) => (
              <div
                key={profile._id}
                onClick={() => handleProfileSelect(profile)}
                className={`p-2 cursor-pointer rounded-md ${
                  selectedProfiles?.some((p) => p._id === profile._id)
                    ? "bg-purple-100"
                    : "hover:bg-gray-100"
                }`}
              >
                {profile.name}
              </div>
            ))}
          </div>

          {/* Add new profile */}
          <div className="mt-2 border-t pt-2">
            <input
              type="text"
              placeholder="New profile name"
              className="w-full p-2 border border-gray-300 rounded-md text-sm mb-2"
              value={newProfile}
              onChange={(e) => setNewProfile(e.target.value)}
              onClick={(e) => e.stopPropagation()} // prevent form focus
            />
            <button
              onClick={handleAddProfile}
              className="w-full bg-purple-500 text-white py-1 rounded-md text-sm hover:bg-purple-600"
              type="button"
            >
              + Add Profile
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
