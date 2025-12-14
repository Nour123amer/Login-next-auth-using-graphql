"use client"
import { useSession } from 'next-auth/react'
import React from 'react'

export default function page() {
    const {data:session} = useSession();
    console.log("Session data ===> ", session)
  return (
    <>
       <p className='text-center text-blue-500 pt-14 text-xl'>Welcome to login with credientials using graphql ...... 
        <span className='text-gray-500'>{session?.user?.name}</span> </p>
    </>
  )
}
