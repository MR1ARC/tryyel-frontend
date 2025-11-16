import React from 'react'

function EmailCard() {
  return (
    <div>
      <form action="">
        <div className='flex flex-col gap-4'>
          <div>
            <label htmlFor="email">Email</label>
          </div>
          <div>
            <input type="email" id="email" name="email" className='border border-gray-300 p-2 rounded' />
          </div>
        </div>
      </form>
    </div>
  )
}

export default EmailCard
