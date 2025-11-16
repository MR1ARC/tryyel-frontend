'use client'
import Link from 'next/link'
import { Router } from 'next/router'
import React from 'react'

export default function page() {
  return (
    <div className='flex flex-col items-center justify-center min-h-screen'>
        <div>New here? </div>
        <div className='text-blue-600'>
            <div className='p-2 border border-blue-600 rounded-md hover:bg-blue-100 cursor-pointer'>
                <Link 
                    href='/auth'
                    prefetch={false}
                    onMouseEnter={() => (Router.prefetch('/auth'))}

                >
                     Sign up for an account
                </Link>
            </div>
            
        </div>
    </div>
  )
}
