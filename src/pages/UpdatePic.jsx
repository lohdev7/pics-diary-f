import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { UserBadge } from "../components/UserBadge";
import { PageTitle } from "../components/PageTitle";
import { PicBox } from "../components/PicBox";
import { TextBoxNew } from "../components/TextBoxNew";
import { BACKEND_URL } from "../config";

export const UpdatePic = () => {
  // Route should be defined as: <Route path="/update/:title" element={<UpdatePage />} />
  const { title } = useParams();
  const [pic, setPic] = useState(null);

  useEffect(() => {
    const fetchPic = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(
          `${BACKEND_URL}/api/pics/title/${encodeURIComponent(title)}`,
          { headers: { Authorization:`Bearer ${token}`} }
        );
        if (Array.isArray(res.data) && res.data.length > 0) {
          setPic(res.data[0]);
        }
      } catch (err) {
        console.error("Error fetching pic for update:", err.response?.data || err.message);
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
        <PageTitle title="Update Pic" />
      </div>

      {/* Main content */}
      <div className="flex flex-col md:flex-row gap-8 p-6">
        {/* Left side: image (no delete button here) */}
        <div className="flex flex-col items-center gap-4 w-2/5">
          <PicBox title={pic.title} s3Key={pic.s3Key} />
        </div>

        {/* Right side: editable text + update button (inside TextBoxNew) */}
        <div className="flex flex-col gap-4 flex-1 w-3/5">
          <TextBoxNew
            id={pic.id}
            initialTitle={pic.title}
            initialDesc={pic.description}
          />
        </div>
      </div>
    </div>
  );
};
