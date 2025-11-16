'use client'
import React from 'react'
import NameCard from '@/component/newUser/nameCard'
import AddressCard from '@/component/newUser/addressCard';
import EmailCard from '@/component/newUser/emailCard';

import AgeCard from '@/component/newUser/ageCard';


export default function Page({ params }) {
    const cards = [
    <NameCard />,
    <EmailCard />,
    <AgeCard />,
    <AddressCard />,
  ];

  const [count, setCount] = React.useState(0);

  const handleNext = () => {
    if (count < cards.length - 1) {
      setCount(count + 1);
    } 
    };

    const handlePrev = () => {
      if (count > 0) {
        setCount(count - 1);
      }
    };

  return (
    <div>
      {cards[count]}
      {
      count < cards.length - 1 ?
        <div>
          <button onClick={handlePrev}>Previous</button>
          <button onClick={handleNext}>Next</button>
        </div>
      :
        <div>
          <button onClick={handlePrev}>Previous</button>
          <button>Ready!</button>
        </div>
      }

    </div>
  )
}





