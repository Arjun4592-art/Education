import React, { useRef } from 'react'
import './Testimonials.css'

import gallery1 from '../../images/banner.jpg'
import gallery2 from '../../images/student-1.jpg'
import gallery3 from '../../images/student-2.jpg'
import gallery4 from '../../images/student-3.jpg'

const Testimonials = () => {
  const slider = useRef()
  let tx = -15
  const slideForword = () => {
    if (tx > -50) {
      tx -= 25
    }
    slider.current.style.transform = `translateX(${tx}%)`
  }
  const slideBackword = () => {
    if (tx < 15) {
      tx += 25
    }
    slider.current.style.transform = `translateX(${tx}%)`
  }
  return (
    <div className='testimonials'>
      <button className='prev-btn btn dark-btn' onClick={slideBackword}>
        ←
      </button>
      <button className='next-btn btn dark-btn' onClick={slideForword}>
        →
      </button>

      <div className='slider'>
        <ul ref={slider}>
          <li>
            <div className='slide'>
              <div className='user-info'>
                <img src={gallery1} alt='' />
                <div>
                  <h3>William Jackson</h3>
                  <span>Education, USA</span>
                </div>
              </div>
              <p>
                Choosing to pursue my degree at Education was one of the best
                decisions I've ever made. The supportive community,
                state-of-the-art facilities, and commitment to academic
                excellence have truly exceeded my exprctations.
              </p>
            </div>
          </li>
          <li>
            <div className='slide'>
              <div className='user-info'>
                <img src={gallery2} alt='' />
                <div>
                  <h3>William Jackson</h3>
                  <span>Education, USA</span>
                </div>
              </div>
              <p>
                Choosing to pursue my degree at Education was one of the best
                decisions I've ever made. The supportive community,
                state-of-the-art facilities, and commitment to academic
                excellence have truly exceeded my exprctations.
              </p>
            </div>
          </li>
          <li>
            <div className='slide'>
              <div className='user-info'>
                <img src={gallery3} alt='' />
                <div>
                  <h3>William Jackson</h3>
                  <span>Education, USA</span>
                </div>
              </div>
              <p>
                Choosing to pursue my degree at Education was one of the best
                decisions I've ever made. The supportive community,
                state-of-the-art facilities, and commitment to academic
                excellence have truly exceeded my exprctations.
              </p>
            </div>
          </li>
          <li>
            <div className='slide'>
              <div className='user-info'>
                <img src={gallery4} alt='' />
                <div>
                  <h3>William Jackson</h3>
                  <span>Education, USA</span>
                </div>
              </div>
              <p>
                Choosing to pursue my degree at Education was one of the best
                decisions I've ever made. The supportive community,
                state-of-the-art facilities, and commitment to academic
                excellence have truly exceeded my exprctations.
              </p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default Testimonials
