'use client'
export const dynamic = "force-dynamic";
import { database } from '@/firebase';
import { collection, doc, getDoc, getDocs } from 'firebase/firestore';
import { useSearchParams } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import VidCard from '../components/VidCard';

export default function Page() { // Component ka naam hamesha Capital (Page) hona chahiye
          const [videoUrl, setVideoUrl] = useState("");
          const [loading, setLoading] = useState(true);
          const searchParams = useSearchParams();
          const id = searchParams.get("id");
          const [data, setData] = useState([])
          const [vids, setVids] = useState([])

          const getVidUrl = async (videoId) => {
                    try {
                              const docRef = doc(database, 'videos', videoId);
                              const docSnap = await getDoc(docRef);

                              if (docSnap.exists()) {
                                        const data = docSnap.data();
                                        setVideoUrl(data.vidUrl);
                                        setData(data)
                              } else {
                                        console.log("Bhai ye wali video toh Firestore me mili hi nahi!");
                              }
                    } catch (error) {
                              console.log("Error fetching video:", error);
                    } finally {
                              setLoading(false);
                    }
          };

          const getData = async () => {
                    try {
                              const collectRef = collection(database, "videos");
                              const snapshot = await getDocs(collectRef);

                              const videoData = snapshot.docs.map((doc) => ({
                                        id: doc.id,
                                        ...doc.data(),
                              }));

                              // search param id
                              const searchId = searchParams.get("id");

                              // matched id ko remove karo
                              const filteredData = videoData.filter(
                                        (video) => video.id !== searchId
                              );

                              console.log(filteredData);

                              setVids(filteredData);

                    } catch (error) {
                              console.log(error);
                    }
          };

          useEffect(() => {
                    // Jab tak URL se sahi id na mil jaye, tab tak function mat chalao
                    if (id) {
                              getVidUrl(id);
                              getData()
                    }
          }, [id]); // Dependency array me id dalna zaroori hai

          if (loading) {
                    return <div className="p-4 text-center">Loading</div>;
          }

          return (
                    <div className="bg-black overflow-y-auto">
                              {videoUrl ? (
                                        <>
                                                  <video
                                                            src={videoUrl}
                                                            controls // Isse Play, Pause, Volume sab chalne lagega
                                                            className="w-full h-auto aspect-video"
                                                  />
                                                  <h2 className='font-semibold text-white p-2'>{data.title}</h2>
                                                  <h2 className='pt-4 px-2 text-white font-bold text-xl'>Recommended Videos</h2>
                                                  {
                                                            vids.map((vid, idx) => (
                                                                      <VidCard key={idx} data={vid} />
                                                            ))
                                                  }
                                        </>
                              ) : (
                                        <div className='flex w-screen h-screen items-center justify-center'>
                                                  <p className="text-red-500">Video Url is not found</p>
                                        </div>
                              )}
                    </div>
          );
}
