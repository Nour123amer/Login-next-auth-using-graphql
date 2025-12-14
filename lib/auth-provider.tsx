import { useSession } from 'next-auth/react'
import React, { useEffect } from 'react'
import { setAccessToken } from './apollo-client';

export default function AuthProvider({children}:{children:React.ReactNode}) {
    const {data:session} = useSession();
    useEffect(()=>{

        if(session?.accessToken){
            setAccessToken(session.accessToken)
        }
    },[session])
  return (
    <>{children}</>
  )
}
