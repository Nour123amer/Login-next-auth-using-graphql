"use client"
import LiveVideo from '@/components/LiveVideo';
import { useSession } from 'next-auth/react'

export default function page() {
    const {data:session} = useSession();
    console.log("Session data ===> ", session)
  return (
    <>
       <p className='text-center text-blue-500 pt-14 text-xl'>Welcome to login with credientials using graphql ...... 
        <span className='text-gray-500'>{session?.user?.name}</span> </p>

        <h2 className='text-center my-6'>Http Live Streaming</h2>

   <LiveVideo playListUrl='https://devstreaming-cdn.apple.com/videos/streaming/examples/img_bipbop_adv_example_fmp4/master.m3u8' />


    </>
  )
}
