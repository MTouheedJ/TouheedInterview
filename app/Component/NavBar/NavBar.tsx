"use client";
import Image from "next/image";
import { useState } from "react";
import { CiSearch } from "react-icons/ci";
import Dummy from "@/app/assets/dummy.jpg";

export function NavBar() {
  const [search, setSearch] = useState<string>("");
  return (
    <div className="w-full border-b p-5 flex justify-between items-center">
      <p className="text-lg font-bold">Test Task</p>
      <div className="flex items-center gap-5">
        <div className=" bg-gray-400 p-2 flex justify-center items-center gap-2 rounded-2xl">
          <CiSearch />
          <input
            type="text"
            className="focus:outline-none text-white"
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="w-10 h-10 bg-gray-400 rounded-full"></div>
        <div className="w-10 h-10 bg-gray-400 rounded-full overflow-hidden ">
          <Image src={Dummy} alt="" objectFit="cover" objectPosition="center" />
        </div>
      </div>
    </div>
  );
}
