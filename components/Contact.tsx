"use client";

import React, { useEffect, useState } from "react";

function makeAvatar(id, size = 200) {
  const seed = encodeURIComponent(id);
  return `https://api.dicebear.com/6.x/adventurer/png?seed=${seed}&size${size}`;
}

export default function Contact({
  selectedUserId,
  onRefresh,
  clearSelectedUser,
}) {
  const [mode, setMode] = useState("view");
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (selectedUserId === "add") {
      setMode("add");
      setUser(null);
      return;
    }

    if (!selectedUserId) return;

    async function fetchUser() {
      const res = await fetch(`/api/contact/${selectedUserId}`);
      const data = await res.json();
      setUser(data.user);
      setMode("view");
    }

    fetchUser();
  }, [selectedUserId]);

  async function handleAdd(e) {
    e.preventDefault();
    const form = new FormData(e.target);

    const newUser = {
      name: form.get("name"),
      age: Number(form.get("age")),
      phone: Number(form.get("phone")),
      email: form.get("email"),
      address: form.get("address"),
      gender: form.get("gender"),
    };

    await fetch("/api/contact/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newUser),
    });

    onRefresh();
    setMode("view");
  }

  async function handleEdit(e) {
    e.preventDefault();
    const form = new FormData(e.target);

    const updated = {
      name: form.get("name"),
      age: Number(form.get("age")),
      phone: Number(form.get("phone")),
      email: form.get("email"),
      address: form.get("address"),
      gender: form.get("gender"),
    };

    await fetch(`/api/contact/${user._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updated),
    });

    onRefresh();
    setMode("view");
  }

  async function handleDelete() {
    if (!confirm("Are you sure you want to delete this contact?")) return;

    await fetch(`/api/contact/${user._id}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
    });

    onRefresh();
    clearSelectedUser();
    setUser(null);
    setMode("view");
  }

  const inputStyle =
    "bg-[#2A2A2A] border border-[#3A3A3A] text-white px-4 py-2 rounded focus:outline-none";

  return (
    <div className="w-10/12 h-[78vh] bg-[#1E1E1E] mt-7 rounded-2xl p-6 overflow-y-auto text-white border border-[#3A3A3A]">
      {mode === "add" && (
        <form onSubmit={handleAdd} className="flex flex-col gap-4">
          <h2 className="text-3xl font-bold mb-2">Add Contact</h2>

          <input
            className={inputStyle}
            name="name"
            placeholder="Name"
            required
          />
          <input className={inputStyle} name="age" placeholder="Age" required />
          <input
            className={inputStyle}
            name="phone"
            placeholder="Phone"
            required
          />
          <input
            className={inputStyle}
            name="email"
            placeholder="Email"
            required
          />
          <input
            className={inputStyle}
            name="address"
            placeholder="Address"
            required
          />
          <input
            className={inputStyle}
            name="gender"
            placeholder="Gender"
            required
          />

          <button className="bg-green-600 px-4 py-2 rounded">Add</button>
        </form>
      )}

      {!user && mode !== "add" && (
        <p className="text-gray-400 text-center mt-20">Select a contact</p>
      )}

      {mode === "edit" && user && (
        <form onSubmit={handleEdit} className="flex flex-col gap-4">
          <h2 className="text-3xl font-bold mb-2">Edit Contact</h2>

          <input className={inputStyle} name="name" defaultValue={user.name} />
          <input className={inputStyle} name="age" defaultValue={user.age} />
          <input
            className={inputStyle}
            name="phone"
            defaultValue={user.phone}
          />
          <input
            className={inputStyle}
            name="email"
            defaultValue={user.email}
          />
          <input
            className={inputStyle}
            name="address"
            defaultValue={user.address}
          />
          <input
            className={inputStyle}
            name="gender"
            defaultValue={user.gender}
          />

          <button className="bg-blue-600 px-4 py-2 rounded">Save</button>
        </form>
      )}

      {mode === "view" && user && (
  <div>
    {/* Avatar */}
    <img
      src={makeAvatar(user._id, 200)}
      className="w-32 h-32 rounded-full border border-[#444] mb-6"
    />

    {/* Name */}
    <h2 className="text-4xl font-bold mb-4">{user.name}</h2>

    {/* INFO CARDS */}
    <div className="mt-6">
      <div className="grid grid-cols-2 gap-6 text-xl font-medium">

        <div className="bg-[#2A2A2A] p-4 rounded-xl border border-[#3A3A3A]">
          <p className="text-gray-400 text-sm mb-1">Age</p>
          <p className="text-white text-2xl">{user.age}</p>
        </div>

        <div className="bg-[#2A2A2A] p-4 rounded-xl border border-[#3A3A3A]">
          <p className="text-gray-400 text-sm mb-1">Email</p>
          <p className="text-white text-2xl break-all">{user.email}</p>
        </div>

        <div className="bg-[#2A2A2A] p-4 rounded-xl border border-[#3A3A3A]">
          <p className="text-gray-400 text-sm mb-1">Phone</p>
          <p className="text-white text-2xl">{user.phone}</p>
        </div>

        <div className="bg-[#2A2A2A] p-4 rounded-xl border border-[#3A3A3A]">
          <p className="text-gray-400 text-sm mb-1">Address</p>
          <p className="text-white text-2xl">{user.address}</p>
        </div>

        <div className="bg-[#2A2A2A] p-4 rounded-xl border border-[#3A3A3A] col-span-2">
          <p className="text-gray-400 text-sm mb-1">Gender</p>
          <p className="text-white text-2xl">{user.gender}</p>
        </div>

      </div>

      {/* BUTTONS */}
      <div className="flex gap-4 mt-8">
        <button
          className="bg-blue-600 hover:bg-blue-700 px-6 py-3 text-lg rounded-lg"
          onClick={() => setMode("edit")}
        >
          Edit
        </button>

        <button
          className="bg-red-600 hover:bg-red-700 px-6 py-3 text-lg rounded-lg"
          onClick={handleDelete}
        >
          Delete
        </button>
      </div>
    </div>
  </div>
)}

    </div>
  );
}
