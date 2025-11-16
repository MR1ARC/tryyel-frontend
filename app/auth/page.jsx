'use client'
import React from 'react'
import OtpSend from '../../component/auth/otpSend'
import OtpVerify from '../../component/auth/otpVerify'
import { useAuth } from '../context/AuthContext'
function Login() {
  const { isSentOtp } = useAuth()
  return (
    <div>
        {isSentOtp ? <OtpVerify /> : <OtpSend />}
    </div>
  )
}

export default Login
