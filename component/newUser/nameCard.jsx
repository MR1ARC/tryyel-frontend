import React from 'react'

function NameCard() {
  return (
    <div className=''>
      <form action="">
        <div className='flex flex-col gap-4'>
          <div> 
            <label htmlFor="name">Name</label>
          </div>
          
          <div>
            <input type="text" id="name" name="name" className='border border-gray-300 p-2 rounded' />
          </div>
          
         
        </div>
        
      </form>
      
    </div>
  )
}

export default NameCard
