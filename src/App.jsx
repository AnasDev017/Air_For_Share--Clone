import React, { useEffect, useState } from "react";
import TextComp from "./components/TextComp";
import HeaderComp from "./components/HeaderComp";
import FooterComp from "./components/FooterComp";
import FilesUploadComp from "./components/FilesUploadComp"
import { HiOutlineMenuAlt2 } from "react-icons/hi";
import { FaRegFolderOpen } from "react-icons/fa6";
export default function App() {
const [Flip, setFlip] = useState(true)
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <HeaderComp/>
      {/* Main Section */}
      <main className="flex flex-1 justify-center items-center p-4">
        <div className="w-full max-w-4xl bg-white rounded-lg shadow-lg flex flex-col md:flex-row">
          {/* Sidebar */}
          <div className="bg-gray-50 border-r gap-7 border-gray-200 flex md:flex-col justify-around md:justify-start md:space-y-6 p-4">
            <button className="text-gray-500 hover:text-indigo-600 text-2xl" onClick={()=>setFlip(true)}>
              <HiOutlineMenuAlt2 className="text-3xl" />
            </button>
            <button className="text-gray-500  hover:text-indigo-600 text-2xl" onClick={()=>setFlip(false)}>
            <FaRegFolderOpen className="text-3xl" />
            </button>
          </div>
          {/* Content */}
          {Flip ? <TextComp/> : <FilesUploadComp/>}
        </div>
      </main>
      {/* Footer */}
      <FooterComp/>
    </div>
  );
}
