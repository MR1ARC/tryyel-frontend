'use client'
import {useState} from 'react'
import { useAuth } from '../../app/context/AuthContext'
import 'react-phone-number-input/style.css'
import PhoneInput from 'react-phone-number-input'


function otpSend() {

    const [phoneNumber, setPhoneNumber] = useState('')
    const { sendOtp, timer, setTimer } = useAuth()



    const handleSendOtp = (e) => {
        e.preventDefault()
        
        console.log(`Sending OTP to ${phoneNumber}`)
        setPhoneNumber('')
        setTimer(30)
        setInterval(() => {
            setTimer((prev) => {
                if (prev > 0) {
                    return prev - 1
                } else {
                    return 0
                }
            })
        }, 1000)
        sendOtp()

    }






  return (
    <div>


        <div className='max-w-md mx-auto mt-10 p-6 border border-gray-300 rounded-lg shadow-md'>
            <form action="" onSubmit={handleSendOtp}>
               
                <div className='space-y-4 flex flex-col items-center justify-center'>
                   
                    <label 
                        htmlFor="phoneNumber"
                        className='text-xl font-medium text-gray-700'
                    >
                        Phone Number
                    </label>
                    
                    <div className=''>
        
                        <PhoneInput
                            international
                            defaultCountry="IN"
                            value={phoneNumber}
                            onChange={setPhoneNumber}
                            className='border border-gray-300 rounded-md  w-full'
                            id='phoneNumber' 
                            name='phoneNumber'
                            placeholder='Enter phone number'
                        />
                        
                    </div>
                    <div>
                        <button 
                            type="submit"
                            className='bg-amber-300 text-white p-2 mt-4 pl-4 pr-4 '
                        >
                            Send OTP
                        </button>
                    </div>
                    <div>

                    </div>
                </div>
            </form>
        </div>
      
    </div>
  )
}

export default otpSend
