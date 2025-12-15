"use client"
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { signIn } from 'next-auth/react'
import { redirect, useRouter } from 'next/navigation'
import { Mail, Lock } from "lucide-react";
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

  const handleLoginWithGoogle = async() =>{
    try{
    const loginWithGoogleResult = await signIn("google",{

      callbackUrl:"/dashboard",
      redirect:true
    });

    console.log("loginWithGoogleResult =>", loginWithGoogleResult)

  }catch(error){
    console.log("login with google error ===>", error)
  }

  }

  return (
    <>


<div className="w-full md:w-1/2 mx-auto my-24 px-4">
  <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 p-10">

    {/* Header */}
    <div className="mb-10 text-center">
      <h2 className="text-4xl font-bold text-gray-900">
        Welcome Back 👋
      </h2>
      <p className="text-gray-500 mt-3 text-[15px]">
        Sign in to access your dashboard and continue learning
      </p>
    </div>

    <form onSubmit={(e) => { handleSubmit(e) }} className="space-y-7">

      {/* Email */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Email Address
        </label>

        <div className="relative group">
          <Mail className="
            absolute left-4 top-1/2 -translate-y-1/2
            w-5 h-5
            text-gray-400
            group-focus-within:text-blue-600
            transition-colors
          " />

          <Input
            onChange={(e) => { setEmail(e.target.value) }}
            value={email}
            type="email"
            placeholder="Enter your email address"
            className="
              h-14
              pl-12
              pr-4
              rounded-xl
              border-gray-300
              focus:border-blue-600
              focus:ring-2
              focus:ring-blue-600/30
              transition-all
              text-[15px]
            "
          />
        </div>
      </div>

      {/* Password */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Password
        </label>

        <div className="relative group">
          <Lock className="
            absolute left-4 top-1/2 -translate-y-1/2
            w-5 h-5
            text-gray-400
            group-focus-within:text-blue-600
            transition-colors
          " />

          <Input
            onChange={(e) => { setPassword(e.target.value) }}
            value={password}
            type="password"
            placeholder="Enter your password"
            className="
              h-14
              pl-12
              pr-4
              rounded-xl
              border-gray-300
              focus:border-blue-600
              focus:ring-2
              focus:ring-blue-600/30
              transition-all
              text-[15px]
            "
          />
        </div>
      </div>

      {/* Submit */}
      <Button
        type="submit"
        className="
          w-full
          h-14
          text-lg
          font-semibold
          rounded-xl
          bg-gradient-to-r
          from-blue-600
          to-blue-700
          hover:from-blue-700
          hover:to-blue-800
          transition-all
          shadow-lg
          hover:shadow-xl
        "
      >
        Sign In
      </Button>

    </form>

    {/* Footer */}
    <div className="mt-8 text-center text-sm text-gray-500">
      Secure login powered by <span className="font-semibold text-gray-700">WorkEgypt</span>
    </div>

  </div>
</div>


    
     </>
  )
}
