import React from 'react'
import './Programs.css'
import person1 from '../../images/student-1.jpg'
import person2 from '../../images/student-2.jpg'
import person3 from '../../images/student-3.jpg'
import icon1 from '../../images/icon-1.png'
import icon2 from '../../images/icon-2.png'
import icon3 from '../../images/icon-3.png'

const Programs = () => {
  return (
    <div className='programs'>
      <div className='program'>
        <img src={person1} alt='' />
        <div className='caption'>
          <img src={icon1} alt='' />
          <p>Graduation Degree</p>
        </div>
      </div>
      <div className='program'>
        <img src={person2} alt='' />
        <div className='caption'>
          <img src={icon2} alt='' />
          <p>Master Degree</p>
        </div>
      </div>
      <div className='program'>
        <img src={person3} alt='' />
        <div className='caption'>
          <img src={icon3} alt='' />
          <p>Post Graduation</p>
        </div>
      </div>
    </div>
  )
}

export default Programs
