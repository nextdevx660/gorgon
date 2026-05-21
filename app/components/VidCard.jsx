import Image from 'next/image'
import { useRouter } from 'next/navigation'
import React from 'react'

export default function VidCard({ data }) {
          const router = useRouter()
          const redirectToWatch = (id) => {
                    router.push('/watch?id=' + id)
          }
          return (
                    <div className='' onClick={() => redirectToWatch(data.id)}>
                              <div className='relative'>
                                        <Image
                                                  src={data.thumbnail}
                                                  alt={data.title}
                                                  width={400}
                                                  height={400}
                                                  className='w-full h-full'
                                        />
                                        <h2 className='right-2 bottom-2 absolute text-sm bg-black text-white px-1 py-0.5 '>{data.duration}</h2>
                              </div>
                              <h2 className='text-white font-semibold p-2'>{data.title}</h2>
                    </div>
          )
}
