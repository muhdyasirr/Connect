"use client";
import React from "react";
import { MdOutlinePersonAdd } from "react-icons/md";

export default function Addbutton({ onAdd }) {
  return (
    <div className="cursor-pointer" onClick={onAdd}>
      <MdOutlinePersonAdd className="w-8 h-5" />
    </div>
  );
}
