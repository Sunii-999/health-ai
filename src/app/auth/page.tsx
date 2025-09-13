'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { supabase } from '@/lib/supabaseClient'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { FaGoogle } from 'react-icons/fa' // You'll need to install react-icons

type FormValues = {
  email: string
  password: string
}

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(false)
  const { register, handleSubmit } = useForm<FormValues>()
  const router = useRouter()

  async function onSubmit(data: FormValues) {
    let error = null
    if (isLogin) {
      const { error: loginError } = await supabase.auth.signInWithPassword({
        email: data.email,
        password: data.password,
      })
      error = loginError
    } else {
      const { error: signUpError } = await supabase.auth.signUp({
        email: data.email,
        password: data.password,
      })
      error = signUpError
    }

    if (error) {
      alert(error.message)
    } else {
      router.push('/onboarding')
    }
  }

  async function handleGoogleSignIn() {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/onboarding`,
      },
    })
    if (error) alert(error.message)
  }

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-black text-white font-sans overflow-hidden p-6">
      <div className="absolute inset-0 z-0 opacity-50 bg-[url('https://images.pexels.com/photos/176793/pexels-photo-176793.jpeg')] bg-cover bg-center"></div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full max-w-sm p-8 md:p-10 bg-gray-900 bg-opacity-70 backdrop-blur-lg rounded-2xl shadow-2xl border border-gray-700"
      >
        <div className="text-center mb-8">
          <Link href="/">
            <h1 className="text-4xl font-extrabold text-white tracking-tight uppercase cursor-pointer">
              FITAI
            </h1>
          </Link>
          <p className="text-gray-400 mt-2 font-light">
              {isLogin ? 'Welcome back.' : 'Join the team.'}
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="flex flex-col space-y-4">
            <input
              type="email"
              placeholder="Email address"
              {...register('email', { required: true })}
              className="bg-gray-800 text-white placeholder-gray-500 border border-gray-700 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition duration-300"
            />
            <input
              type="password"
              placeholder="Password"
              {...register('password', { required: true })}
              className="bg-gray-800 text-white placeholder-gray-500 border border-gray-700 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition duration-300"
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full bg-white text-black font-bold uppercase py-3 rounded-lg shadow-lg hover:bg-gray-200 transition duration-300"
          >
            {isLogin ? 'Sign In' : 'Sign Up'}
          </motion.button>
        </form>

        <div className="relative my-6 text-center">
            <span className="relative z-10 text-xs uppercase text-gray-500 bg-gray-900 px-2">
                Or continue with
            </span>
            <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-700"></div>
            </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleGoogleSignIn}
          className="w-full flex items-center justify-center space-x-2 bg-gray-800 text-white font-medium py-3 rounded-lg shadow-md hover:bg-gray-700 transition duration-300"
        >
          <FaGoogle className="h-5 w-5" />
          <span>Sign In with Google</span>
        </motion.button>
        
        <div className="text-center mt-6">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-sm font-medium text-gray-400 hover:text-white transition-colors duration-300"
          >
            {isLogin ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
          </button>
        </div>
      </motion.div>
    </div>
  )
}