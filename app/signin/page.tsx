"use client"
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function Signin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleSubmit = async (e:React.FormEvent)=> {
    e.preventDefault();
    const loginResult = await signIn("credentials",{
      redirect:false,
      email: email.trim(),
      password: password
    })

    console.log("logged in successfully....")
    console.log("loginResult ===>", loginResult);
    router.push("/dashboard");
  }

  return (
    <>

    <div className='w-1/2 mx-auto mt-12'> 
    <form onSubmit={(e)=>{handleSubmit(e)}}>
        <Input 
        onChange={(e)=>{setEmail(e.target.value)}}
        value={email} className='mb-4 p-2' type='email' placeholder='enter your email address...' />
        <Input
        onChange={(e)=>{setPassword(e.target.value)}}
        value={password} className='mb-4 p-2' type='password' placeholder='enter your password ...' />

         <Button
         className='bg-blue-600 text-white text-[22px] w-full' type='submit' >Sign In</Button>
        
    </form>
    </div>
    
     </>
  )
}
