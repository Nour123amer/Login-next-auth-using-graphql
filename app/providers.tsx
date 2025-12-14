"use client"
import { client, setAccessToken } from '@/lib/apollo-client';
import AuthProvider from '@/lib/auth-provider';
import { ApolloProvider } from '@apollo/client/react';
import { SessionProvider, useSession } from 'next-auth/react'
import React, { useEffect } from 'react'

export function ApolloWrapper({children}:{children:React.ReactNode}){
    const {data:session} = useSession();


    // useEffect(()=>{

    //     if(session.accessToken) setAccessToken(session.accessToken)
    // },[session])

    return(
        <ApolloProvider client={client}>
            <AuthProvider>
                {children}
            </AuthProvider>

        </ApolloProvider>
    )
}


export default function Providers({children}:{children:React.ReactNode}) {
  return (
    <SessionProvider>
        <ApolloWrapper>
            {children} 
        </ApolloWrapper>
    </SessionProvider>
  )
}
