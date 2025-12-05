"use client";

import React, { useEffect, useState } from "react";
import Addbutton from "./Addbutton";
import { FaAddressBook } from "react-icons/fa";
import { SignedIn, SignedOut, SignInButton } from "@clerk/nextjs";


function makeAvatar(id, size = 150) {
  const seed = encodeURIComponent(id);
  return `https://api.dicebear.com/6.x/adventurer/png?seed=${seed}&size=${size}`;
}

export default function Sidebar({ selectedUserId, onSelectUser, refreshTrigger }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUsers() {
      setLoading(true);
      const res = await fetch("/api/contact/list");
      const data = await res.json();

      const mapped = data.users.map((u) => ({
        id: u._id,
        name: u.name,
        email: u.email,
        avatar: makeAvatar(u._id),
      }));

      setUsers(mapped);
      setLoading(false);
    }

    loadUsers();
  }, [refreshTrigger]);

  return (
    <>

      <SignedOut>
        <div className="h-[78vh] w-3/12 mt-6 rounded-2xl bg-[#1E1E1E] 
                        p-4 shadow-md flex flex-col gap-3 border border-[#3A3A3A]
                        justify-center items-center text-white">

          <p className="text-xl font-semibold mb-4">Please sign in to view contacts</p>

          <SignInButton mode="modal">
            <button className="px-5 py-2 bg-blue-600 rounded-lg hover:bg-blue-700">
              Sign In
            </button>
          </SignInButton>
        </div>
      </SignedOut>

      <SignedIn>
        <div className="h-[78vh] w-3/12 mt-6 rounded-2xl bg-[#1E1E1E] 
                        p-4 shadow-md flex flex-col gap-3 border border-[#3A3A3A]">

          {/* Header */}
          <div className="flex justify-between items-center p-4 rounded-xl bg-[#2A2A2A] border border-[#3A3A3A]">
            <div className="flex items-center gap-2 text-white font-semibold text-lg">
              All Contacts
              <FaAddressBook className="w-5 h-5" />
            </div>
            <Addbutton onAdd={() => onSelectUser("add")} />
          </div>

          {/* Contacts List */}
          <div className="mt-4 flex-1 overflow-y-auto no-scrollbar pr-2 flex flex-col gap-3">
            {loading ? (
              <p className="text-gray-400 text-center mt-10">Loading contacts...</p>
            ) : users.length === 0 ? (
              <p className="text-gray-400 text-center mt-10">No contacts found</p>
            ) : (
              users.map((u) => {
                const isSelected = selectedUserId === u.id;

                return (
                  <div
                    key={u.id}
                    onClick={() => onSelectUser(u.id)}
                    className={`p-3 rounded-xl cursor-pointer transition-all flex gap-3 items-center
                    ${isSelected ? "bg-black text-white shadow-md" : "bg-[#2A2A2A] hover:bg-[#3A3A3A]"}`}
                  >
                    <img
                      src={u.avatar}
                      className="w-10 h-10 rounded-full object-cover border border-[#444]"
                    />

                    <div>
                      <p className="text-white font-semibold">{u.name}</p>
                      <p className="text-gray-400 text-sm">{u.email}</p>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </SignedIn>
    </>
  );
}
