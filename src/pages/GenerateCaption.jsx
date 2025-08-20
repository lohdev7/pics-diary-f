import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import { UserBadge } from "../components/UserBadge";
import { PageTitle } from "../components/PageTitle";
import { TextBox } from "../components/TextBox";
import { PicSelect } from "../components/PicSelect";
import { BACKEND_URL } from "../config";

export const GenerateCaption = () => {
  const location = useLocation();
  const username = location.state?.username || "Guest";
  const [pics, setPics] = useState([]);
  const [selectedPics, setSelectedPics] = useState([]); // stores objects: {_id, s3Key}
  const [caption, setCaption] = useState("");

  // Fetch all pics
  useEffect(() => {
    const fetchPics = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`${BACKEND_URL}/api/pics`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setPics(res.data);
      } catch (err) {
        console.error("Error fetching pics:", err);
      }
    };
    fetchPics();
  }, []);

  // Toggle selection of a pic (using s3Key for unique identification)
  const toggleSelect = (pic) => {
    setSelectedPics((prev) => {
      // Check if pic is already selected using s3Key for uniqueness
      const existingIndex = prev.findIndex((p) => p.s3Key === pic.s3Key);
      
      if (existingIndex !== -1) {
        // Remove pic if already selected
        return prev.filter((p) => p.s3Key !== pic.s3Key);
      } else {
        // Add pic with both _id and s3Key - handle ObjectId format
        const picId = pic._id?.$oid || pic._id || pic.id;
        return [...prev, { _id: picId, s3Key: pic.s3Key }];
      }
    });
  };

  // Generate caption
  const generateCaption = async () => {
    if (selectedPics.length === 0) {
      alert("Please select at least one picture.");
      return;
    }

    // Extract only the photo IDs for backend - handle different ID formats
    const photoIds = selectedPics.map((p) => {
      // Handle ObjectId format or regular string ID
      return p._id?.$oid || p._id || null;
    }).filter(id => id !== null); // Remove any null IDs
    
    console.log("Selected pics:", selectedPics);
    console.log("Photo IDs being sent:", photoIds);
    
    if (photoIds.length === 0) {
      alert("Error: No valid photo IDs found. Please try again.");
      return;
    }
    
    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(
        `${BACKEND_URL}/api/generate-captions`,
        { photoIds },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setCaption(res.data.caption);
    } catch (err) {
      console.error("Error generating caption:", err.response?.data || err.message);
    }
  };

  // Copy caption to clipboard
  const handleCopy = () => {
    if (!caption) return;
    navigator.clipboard.writeText(caption);
    alert("Caption copied to clipboard!");
  };

  return (
    <div className="min-h-screen text-white flex flex-col">
      {/* Navbar */}
      <div className="flex justify-between items-center p-4">
        <UserBadge username={username} />
        <PageTitle title="Generate Caption" />
      </div>

      {/* Main content */}
      <div className="flex flex-1 p-6 gap-6">
        {/* Left: pics grid */}
        <div className="w-2/3 grid grid-cols-3 gap-4 auto-rows-max">
          {pics.map((pic) => (
            <PicSelect
              key={pic.s3Key}
              title={pic.title}
              s3Key={pic.s3Key}
              isSelected={selectedPics.some((p) => p.s3Key === pic.s3Key)}
              onToggle={() => toggleSelect(pic)}
            />
          ))}
        </div>

        {/* Right: generate + result */}
        <div className="w-1/3 flex flex-col gap-4">
          <button
            className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-600"
            onClick={generateCaption}
          >
            Generate
          </button>

          <TextBox title="Generated Caption" description={caption} />

          <button
            className="bg-gray-200 hover:bg-gray-300 text-black font-medium py-2 px-4 rounded-lg shadow-sm"
            onClick={handleCopy}
            disabled={!caption}
          >
            Copy
          </button>
        </div>
      </div>
    </div>
  );
};