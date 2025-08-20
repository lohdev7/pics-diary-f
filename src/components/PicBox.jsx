import React, { useState, useEffect } from "react";
import axios from "axios";
import { BACKEND_URL } from "../config";

export const PicBox = ({ title, s3Key }) => {
  const [imageUrl, setImageUrl] = useState(null);

  useEffect(() => {
    const fetchViewUrl = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get(
          `${BACKEND_URL}/api/view-url`,
          {
            headers: { Authorization: `Bearer ${token}` },
            params: { key: s3Key },
          }
        );

        // assuming your backend returns { url: "https://..." }
        setImageUrl(response.data.viewUrl);
      } catch (error) {
        console.error(
          "Error hitting view-url photo for pic page:",
          error.response?.data || error.message
        );
      }
    };

    fetchViewUrl();
  }, [s3Key]);

  return (
    <div className="bg-gray-200 rounded-lg shadow-md p-2 flex flex-col items-center">
      {imageUrl ? (
        <img
          src={imageUrl}
          alt={title}
          className="w-64 h-64 object-cover rounded-lg"
        />
      ) : (
        <p className="text-gray-500">Loading...</p>
      )}
    </div>
  );
};
