import { useEffect, useState } from "react";
import axios from "axios";
import { BACKEND_URL } from "../config";
import { useNavigate } from "react-router-dom";

export const Pic = ({ title, s3Key, id }) => {
  const navigate = useNavigate();
  const [viewUrl, setViewUrl] = useState("");

  useEffect(() => {
    const fetchUrl = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`${BACKEND_URL}/api/view-url`, {
          headers: { Authorization: `Bearer ${token}` },
          params: { key: s3Key }
        });
        setViewUrl(res.data.viewUrl); // store URL
      } catch (error) {
        console.error("Error fetching view URL:", error.response?.data || error.message);
      }
    };
    fetchUrl();
  }, [s3Key]);

  const onClick = () => {
    navigate(`/pic-page/${encodeURIComponent(title)}`);
  };

  return (
    <div className="bg-gray-200 rounded-lg shadow-md p-2 flex flex-col items-center">
      <img
        src={viewUrl}
        alt={title}
        className="w-32 h-32 object-cover rounded-lg"
      />
      <button
        onClick={onClick}
        className="mt-2 bg-gray-800 text-white px-3 py-1 rounded hover:bg-gray-600"
      >
        {title}
      </button>
    </div>
  );
};
