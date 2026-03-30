import React from 'react'
import { motion } from 'framer-motion'
import { Card } from '../components/ui/Card'
import { Mail, ArrowRight, RefreshCcw } from 'lucide-react'
import { Button } from '../components/ui/Button'

export default function VerifyEmail() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md text-center"
      >
        <div className="mb-8 flex justify-center">
          <div className="w-20 h-20 bg-indigo-light rounded-full flex items-center justify-center text-indigo">
            <Mail className="w-10 h-10" />
          </div>
        </div>

        <h1 className="text-3xl font-extrabold text-indigo mb-2">Check your email</h1>
        <p className="text-indigo-mid opacity-70 mb-8">
          We've sent a verification link to your email address. Please click the link to activate your account.
        </p>

        <Card className="p-6 space-y-4">
          <Button className="w-full py-4 flex items-center justify-center gap-2">
            Open Email App <ArrowRight className="w-5 h-5" />
          </Button>

          <button className="text-indigo font-bold text-sm flex items-center gap-2 mx-auto hover:underline">
            <RefreshCcw className="w-4 h-4" />
            Resend verification email
          </button>
        </Card>

        <p className="mt-8 text-indigo-mid text-sm">
          Already verified? <a href="/login" className="font-bold text-indigo hover:underline">Log in here</a>
        </p>
      </motion.div>
    </div>
  )
}
