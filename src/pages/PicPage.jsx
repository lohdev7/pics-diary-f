import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { UserBadge } from "../components/UserBadge";
import { PageTitle } from "../components/PageTitle";
import { PicBox } from "../components/PicBox";
import { TextBox } from "../components/TextBox";
import { NavButton } from "../components/NavButton";
import { BACKEND_URL } from "../config";

export const PicPage = () => {
  const { title } = useParams(); // title from URL
  const [pic, setPic] = useState(null);
  const navigate = useNavigate();

  // Debug state to track fetch status
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPic = async () => {
      try {
        console.log("Fetching pic for title:", title);
        const token = localStorage.getItem("token");
        console.log("Token:", token);

        if (!title) {
          setError("Title param is missing!");
          setFetching(false);
          return;
        }

        const res = await axios.get(`${BACKEND_URL}/api/pics/title/${encodeURIComponent(title)}`, {
          headers: { Authorization: `Bearer ${token}` }
        });

        console.log("Backend response:", res.data);

        if (!Array.isArray(res.data) || res.data.length === 0) {
          setError("No pic found for this title");
          setFetching(false);
          return;
        }

        setPic(res.data[0]); // set the first item
        setFetching(false);
      } catch (err) {
        console.error("Error fetching pic:", err.response?.data || err.message);
        setError(err.response?.data?.error || err.message);
        setFetching(false);
      }
    };

    fetchPic();
  }, [title]);

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`${BACKEND_URL}/api/delete/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert("Deleted successfully!");
      navigate("/savedpics", { state: { username: pic.userId } });

    } catch (err) {
      console.error("Delete error:", err.response?.data || err.message);
      alert("Delete failed");
    }
  };

  if (fetching) {
    return <div className="text-white p-6">Loading...</div>;
  }

  if (error) {
    return <div className="text-red-500 p-6">Error: {error}</div>;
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
          <PicBox title={pic.title} s3Key={pic.s3Key} />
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
