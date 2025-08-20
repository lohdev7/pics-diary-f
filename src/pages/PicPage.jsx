import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { UserBadge } from "../components/UserBadge";
import { PageTitle } from "../components/PageTitle";
import { PicBox } from "../components/PicBox";
import { TextBox } from "../components/TextBox";
import { NavButton } from "../components/NavButton";
import { BACKEND_URL } from "../config";

export const PicPage = () => {
  const { title } = useParams(); // pulled from URL
  const [pic, setPic] = useState(null);

  useEffect(() => {
    const fetchPic = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`${BACKEND_URL}/api/pics/title/${title}`, {
          headers: { Authorization:`Bearer ${token}`}
        });
        // your API returns a List, so take first item
        setPic(res.data[0]);
      } catch (err) {
        console.error("Error fetching pic details:", err.response?.data || err.message);
      }
    };
    fetchPic();
  }, [title]);

  if (!pic) {
    return <div className="text-white p-6">Loading...</div>;
  }

  return (
    <div className="min-h-screen text-white flex flex-col">
      {/* Top row */}
      <div className="flex justify-between items-center p-4">
        <UserBadge username={pic.userId} />
        <PageTitle title="Pic" />
      </div>

      {/* Main content */}
      <div className="flex flex-col md:flex-row gap-8 p-6">
        {/* Left side: image + delete button */}
        <div className="flex flex-col items-center gap-4 w-2/5">
          <PicBox title={pic.title} Key={pic.s3Key} />
          <button
            className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-600"
            onClick={() => handleDelete(pic.id)}
          >
            Delete
          </button>
        </div>

        {/* Right side: text + update button */}
        <div className="flex flex-col gap-4 flex-1 w-3/5">
          <TextBox title={pic.title} description={pic.description} />
          <NavButton label="Update" route={`/update/${encodeURIComponent(pic.title)}`} />

        </div>
      </div>
    </div>
  );
};
