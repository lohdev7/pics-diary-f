import React, { useState, useEffect } from "react";
import axios from "axios";
import { BACKEND_URL } from "../config";

export const PicSelect = ({ title, s3Key, isSelected, onToggle }) => {
  const [viewUrl, setViewUrl] = useState("");

  useEffect(() => {
    const fetchViewUrl = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`${BACKEND_URL}/api/view-url`, {
          headers: { Authorization: `Bearer ${token}` },
          params: { key: s3Key },
        });
        setViewUrl(res.data.viewUrl);
      } catch (err) {
        console.error("Error fetching view URL:", err.response?.data || err.message);
      }
    };
    fetchViewUrl();
  }, [s3Key]);

  return (
    <div
      className={`bg-gray-200 rounded-lg shadow-md p-2 flex flex-col items-center cursor-pointer ${
        isSelected ? "ring-4 ring-gray-700" : ""
      }`}
      onClick={onToggle}
    >
      <img
        src={viewUrl}
        alt={title}
        className="w-32 h-32 object-cover rounded-lg"
      />
      <div className="mt-2 text-black font-medium">{title}</div>
    </div>
  );
};