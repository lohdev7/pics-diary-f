import { useState } from "react";
import axios from "axios";
import { BACKEND_URL } from "../config";
import { useNavigate } from "react-router-dom";

export function UploadBox({username}) {
   const navigate=useNavigate();
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [file, setFile] = useState(null);
  

  const handleUpload = async () => {
   
    if (!file) {
      alert("Please select a file before uploading");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const filesize = file.size; // file size in bytes

      // 1️⃣ Step 1: Send metadata to backend
      const res = await axios.post(
        `${BACKEND_URL}/api/upload`,
        {
          title,
          description: desc,
          filesize
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const { uploadUrl } = res.data;

      // 2️⃣ Step 2: Upload file directly to S3
      await axios.put(uploadUrl, file, {
        headers: { "Content-Type": file.type }
      });

      alert("Upload successful!");
      setTitle("");
      setDesc("");
      setFile(null);
      navigate("/savedpics",{state:{username}});
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || "Upload failed");
    }
  };

  return (
    <div className="bg-gray-200 p-4 rounded-lg shadow-md">
      {/* Title */}
      <input
        type="text"
        placeholder="title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="bg-gray-50  mb-3 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 "
      />

      {/* Description */}
      <input
        type="text"
        placeholder="desc"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
        className="bg-gray-50 border mb-3 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 "
      />

      {/* File Input */}
      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
        className="bg-gray-50 border border-gray-300 mb-3 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 "
      />

      {/* Upload Button */}
      <button
        onClick={handleUpload}
        className="bg-gray-800 text-white px-4 py-2 rounded-lg w-full hover:bg-gray-900"
      >
        Upload
      </button>
    </div>
  );
}
