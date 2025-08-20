import React from "react";
import { UserBadge } from "../components/UserBadge";
import { NavButton } from "../components/NavButton";
import { PageTitle } from "../components/PageTitle";
import { UploadBox } from "../components/UploadBox";
import { useLocation } from "react-router-dom";

export const  Dashboard=() =>{

  const location = useLocation();
  const username = location.state?.username || "Guest"; // fallback if missing

  return (
    <div className="min-h-screen  text-white flex flex-col">
      {/* Top row */}
      <div className="flex justify-between items-center p-4">
        <UserBadge username={username} />
        <PageTitle title="Dashboard" />
      </div>

      {/* Main content area */}
      

      
      <div className="  flex  flex-1 p-4 flex-col"> 
        <div className=" flex justify-center">
        
        {/* Left sidebar */}
        <div className="w-1/4 flex flex-col space-y-4">
          <NavButton label="Saved Pics" route="/savedpics" username={username} />
          <NavButton label="Generate Caption" route="/generate-caption" username={username} />
        </div>

        {/* Right side: upload form */}
        <div className="w-3/4  flex justify-center items-start">
        <div className="w-full  pl-4"><UploadBox username={username}/></div>

        </div>
        

        </div>
        
         
      </div>
    </div>
  );
}
