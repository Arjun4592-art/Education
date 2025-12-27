import React from 'react'
import './Campus.css'

import gallery1 from '../../images/banner.jpg'
import gallery2 from '../../images/student-1.jpg'
import gallery3 from '../../images/student-2.jpg'
import gallery4 from '../../images/student-3.jpg'

const Campus = () => {
  return (
    <div className='campus'>
      <div className='gallery'>
        <img src={gallery1} alt='' />
        <img src={gallery2} alt='' />
        <img src={gallery3} alt='' />
        <img src={gallery4} alt='' />
      </div>
      <button className='btn dark-btn'>See more here →</button>
    </div>
  )
}

export default Campus
