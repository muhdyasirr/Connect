"use client";

import { SignedIn, UserButton } from "@clerk/nextjs";
import React from "react";
import { FaRocketchat } from "react-icons/fa";
import { TfiLayoutMenuSeparated } from "react-icons/tfi";

export default function Navbar() {
  return (
    <div className="w-full rounded-2xl bg-[#1E1E1E] shadow-md ">
      
   
      <div className="flex justify-between items-center px-7 py-6">
        

        <div className="flex items-center text-2xl font-semibold text-white gap-2 hover:underline cursor-pointer">
          <FaRocketchat className="w-10 h-8 text-white" />
          Connect
        </div>

        <div>
          
        </div>

      
        <div className="p-2 rounded-full bg-[#2A2A2A] border border-[#3A3A3A] cursor-pointer hover:bg-[#3A3A3A] transition justify-center">
          <SignedIn>
              <UserButton />
            </SignedIn>
          <TfiLayoutMenuSeparated className="ml-1 h-6 text-white" />
        </div>
      </div>

   
      <div className="border border-[#3A3A3A] rounded-full w-full h-10 text-center text-gray-300 bg-[#2A2A2A] p-1">
        Connect helps you stay in touch with the people who matter.
        You can chat instantly, save contacts, and manage your conversations 
        with ease — all in one clean and modern interface.
      </div>
    </div>
  );
}
