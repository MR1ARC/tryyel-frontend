import React from 'react'

function AddressCard() {
  return (
    <div>
      <form action="">
        <div className='flex flex-col gap-4'>
            <div>
                <label htmlFor="country">Country</label>
            </div>
            <div>
                <input type="text" id="country" name="country" className='border border-gray-300 p-2 rounded' />
            </div>
            <div>
                <label htmlFor="city">City</label>
            </div>
            <div>
                <input type="text" id="city" name="city" className='border border-gray-300 p-2 rounded' />
            </div>
            <div>
                <label htmlFor="street">Street Address</label>
            </div>
            <div>
                <input type="text" id="street" name="street" className='border border-gray-300 p-2 rounded' />
            </div>
        </div>
      </form>
    </div>
  )
}

export default AddressCard;
