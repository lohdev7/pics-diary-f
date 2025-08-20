import React, { useState,useEffect } from "react";
import { UserBadge } from "../components/UserBadge";
import { PageTitle } from "../components/PageTitle";
import { Pic } from "../components/Pic";
import axios from "axios";
import { BACKEND_URL } from "../config";
import { useLocation } from "react-router-dom";

export const SavedPics = () => {
  const location = useLocation();
    const username = location.state?.username || "Guest"; // fallback if missing
  const [pics,setPics] = useState([]);
   
   const getPics = async () => {
   
   

    try {
      const token = localStorage.getItem("token");

       console.log("Token from localStorage:", token);  
      

     
      const res = await axios.get(
        `${BACKEND_URL}/api/pics`,
        
        { headers: { Authorization:`Bearer ${token}`} })
        setPics(res.data);
        console.log("Request headers:", res.config.headers);
      }
  
    

      
     catch (err) {
      console.error(err);
      alert(err.response?.data?.error || "get-pics failed");
    }
  };
      useEffect(() => {
    getPics();
  }, []);

   return ( 
    <div className="min-h-screen text-white flex flex-col">
      {/* Top bar */}
      <div className="flex justify-between items-center p-4">
        <UserBadge username={username} />
        <PageTitle title="Saved Pics" />
      </div>

      {/* Grid of saved pics */}
      <div className="p-4 grid grid-cols-4 gap-4">
        {pics.map((pic) => (
          <Pic
            s3Key={pic.s3Key}
            title={pic.title}
            id={pic._id}
            key={pic.s3Key}
          />
        ))}
      </div>
    </div>
  );
};
