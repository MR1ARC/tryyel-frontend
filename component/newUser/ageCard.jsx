import React from 'react'

function AgeCard() {
  return (
    <div>
      <form action="">
        <div className='flex flex-col gap-4'>
          <div>
            <label htmlFor="age">Age</label>
          </div>
          <div>
            <input type="number" id="age" name="age" className='border border-gray-300 p-2 rounded' />
          </div>
        </div>
      </form>
    </div>
  )
}

export default AgeCard
