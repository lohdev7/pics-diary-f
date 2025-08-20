import React, { useState } from "react";
import axios from "axios";
import { BACKEND_URL } from "../config";

export const TextBoxNew = ({ id, initialTitle, initialDesc }) => {
  const [title, setTitle] = useState(initialTitle || "");
  const [desc, setDesc] = useState(initialDesc || "");

  const handleUpdate = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.put(
        `${BACKEND_URL}/api/update`,
        {
          id, // required to identify which photo to update
          title: title.trim() !== "" ? title : null,
          description: desc.trim() !== "" ? desc : null,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert(res.data); // "Photo updated successfully"
    } catch (err) {
      console.error("Update error:", err);
      alert("Failed to update photo");
    }
  };

  return (
    <div className="bg-gray-200 p-4 rounded-lg shadow-md">
      <input
        type="text"
        placeholder="title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="bg-gray-50 mb-3 border border-gray-300 text-black text-3xl font-semibold rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 text-center"
      />
      <input
        type="text"
        placeholder="desc"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
        className="bg-gray-50 border mb-3 border-gray-300 text-black text-xl rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
      />

      <button
        onClick={handleUpdate}
        className="bg-gray-800 text-white px-4 py-2 rounded-lg w-full hover:bg-gray-900"
      >
        Update
      </button>
    </div>
  );
};
