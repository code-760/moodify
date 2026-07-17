import React from 'react'
import  "../Style/loader.scss"

export default function Loader() {
  return (
    <div className='loder'> 
      <svg viewBox="25 25 50 50">
        <circle r="20" cy="50" cx="50"></circle>
      </svg>
    </div>
  );
}

