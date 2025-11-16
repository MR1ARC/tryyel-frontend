'use client'
import { useAuth } from '@/app/context/AuthContext'
import {useState} from 'react'
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components-imported/ui/input-otp"

function OtpSend() {

    const { timer } = useAuth()

    
    const [otp, setOtp] = useState('')

    const verifyOtp = (e) => {
        e.preventDefault()

        console.log(`Verifying OTP ${otp}`)
        setOtp('')
    }

    




  return (
    <div>


        <div className='max-w-md mx-auto mt-10 p-6 border border-gray-300 rounded-lg shadow-md'>
            <form 
                action="" 
                onSubmit={verifyOtp}
                className='space-y-4  flex flex-col items-center justify-center'
            >
                <div>
                    <InputOTP maxLength={6}
                    value={otp}
                    onChange={setOtp}
                    >
                        <InputOTPGroup>
                            <InputOTPSlot index={0} />
                            <InputOTPSlot index={1} />
                            <InputOTPSlot index={2} />
                        </InputOTPGroup>
                        <InputOTPSeparator />
                        <InputOTPGroup>
                            <InputOTPSlot index={3} />
                            <InputOTPSlot index={4} />
                            <InputOTPSlot index={5} />
                        </InputOTPGroup>
                    </InputOTP>
                </div>
                <div className='flex gap-4'>
                    <div className='bg-amber-400 text-white p-2  mt-4'>
                        <button>{timer > 0 ? `Resend OTP in ${timer}s` : 'Resend OTP'}</button>
                    </div>
                    <div>

                        <button 
                            type="submit"
                            className='bg-amber-400 text-white p-2  mt-4'
                        >
                            Verify OTP
                        </button>
                    </div>
                </div>
                
            </form>
        </div>
      
    </div>
  )
}

export default OtpSend
