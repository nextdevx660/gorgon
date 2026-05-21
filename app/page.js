'use client'

import { database } from "@/firebase";
import Image from "next/image";
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import VidCard from "./components/VidCard";

export default function Home() {
  const [data, setData] = useState([]);
  const [password, setPassword] = useState("");
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [error, setError] = useState("");

  const getData = async () => {
    try {
      const collectRef = collection(database, "videos");
      const snapshot = await getDocs(collectRef);
      const videoData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      console.log(videoData);
      setData(videoData);
    } catch (error) {
      console.log(error);
    }
  };



  // Jab isAuthorized true hoga, tabhi data fetch hoga
  useEffect(() => {
    if (isAuthorized) {
      getData();
    }
  }, [isAuthorized]);

  const handlePasswordSubmit = (e) => {
    e.preventDefault();

    // Yahan apna sahi password daal dena
    const correctPassword = "comatozze";

    if (password === correctPassword) {
      setIsAuthorized(true);
      setError("");
    } else {
      setError("Galat password hai bhai! Fir se try karo.");
    }
  };

  // 1. Agar authorized nahi hai, toh password screen dikhao
  if (!isAuthorized) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
        <form
          onSubmit={handlePasswordSubmit}
          className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm"
        >
          <h2 className="text-xl font-bold mb-4 text-center text-gray-800">
            Enter Password to Access Videos
          </h2>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded mb-3 text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded transition duration-200"
          >
            Submit
          </button>
        </form>
      </div>
    );
  }

  // 2. Agar authorized hai, toh main content (videos) dikhao
  return (
    <div className="bg-black grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {data.map((vid, idx) => (
        <VidCard key={vid.id || idx} data={vid} />
      ))}
    </div>
  );
}