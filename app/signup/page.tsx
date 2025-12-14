"use client"
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { SignupDocument } from '@/src/graphql/generated/graphql';
import { useMutation } from '@apollo/client/react';
import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react'

export default function Signup() {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
      const [password, setPassword] = useState("");
      const [phone, setPhone] = useState("");
      const [confirmPass, setConfirmPass] = useState("");
      const router = useRouter();
      const [signup] = useMutation(SignupDocument)

    const handleSubmit = async (e:FormEvent) =>{
           e.preventDefault()
        const signupResult = await signup({
            variables:{
                input:{
                        firstName:firstName,
                        lastName: lastName,
                        email: email,
                        password: password,
                        phone: phone
                }
            }
        })
        console.log("signupResult ===> ", signupResult)
        console.log("registered successfully...");
        router.push("/signin")
    }
  return (
    <>
      <div className='w-1/2 mx-auto mt-12'> 
    <form onSubmit={(e)=>{handleSubmit(e)}}>
        <Input
        onChange={(e)=>{setFirstName(e.target.value)}}
        value={firstName} className='mb-4 p-2' type='name' placeholder='enter your first name...' />
          <Input
        onChange={(e)=>{setLastName(e.target.value)}}
        value={lastName} className='mb-4 p-2' type='name' placeholder='enter your last name...' />
         <Input
        onChange={(e)=>{setPhone(e.target.value)}}
        value={phone} className='mb-4 p-2' type='phone' placeholder='enter your phone number...' />
        <Input
        onChange={(e)=>{setEmail(e.target.value)}}
        value={email} className='mb-4 p-2' type='email' placeholder='enter your email address...' />
        <Input
        onChange={(e)=>{setPassword(e.target.value)}}
        value={password} className='mb-4 p-2' type='password' placeholder='enter your password ...' />

         <Input
        onChange={(e)=>{setConfirmPass(e.target.value)}}
        value={confirmPass} className='mb-4 p-2' type='password' placeholder='enter your password ...' />

         <Button
         className='bg-blue-600 text-white text-[22px] w-full' type='submit' >Sign up</Button>
        
    </form>
    </div>
    </>
  )
}
