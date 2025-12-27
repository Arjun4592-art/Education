import './Navbar.css'
import React, { useState, useEffect } from 'react'
import logo from '../../../assets/react.svg'
import { Link } from 'react-scroll'
import menu from '../../images/menu.png'

const Navbar = () => {
  const [sticky, setSticky] = useState(false)

  useEffect(() => {
    window.addEventListener('scroll', () => {
      window.scrollY > 100 ? setSticky(true) : setSticky(false)
    })
  }, [])

  const [mobile, setMobile] = useState(false)
  const toggleMenu = () => {
    console.log(mobile)
    mobile ? setMobile(false) : setMobile(true)
  }
  return (
    <nav className={`container ${sticky ? 'dark-nav' : ''}`}>
      <img src={logo} alt='Logo' className='logo' />
      <ul className={mobile ? '' : 'mobile-menu'}>
        <li>
          <Link to='hero' smooth={true} offset={0} duration={500}>
            Home
          </Link>
        </li>
        <li>
          <Link to='programs' smooth={true} offset={-250} duration={500}>
            Programs
          </Link>
        </li>
        <li>
          <Link to='about' smooth={true} offset={-150} duration={500}>
            About us
          </Link>
        </li>
        <li>
          <Link to='campus' smooth={true} offset={-250} duration={500}>
            Campus
          </Link>
        </li>
        <li>
          <Link to='testimonials' smooth={true} offset={-250} duration={500}>
            Testimonials
          </Link>
        </li>
        <li>
          <Link
            className='btn'
            to='contact'
            smooth={true}
            offset={-250}
            duration={500}
          >
            Contact us
          </Link>
        </li>
      </ul>
      <img src={menu} alt='' className='menu-icon' onClick={toggleMenu} />
    </nav>
  )
}

export default Navbar
