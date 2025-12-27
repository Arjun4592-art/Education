import React from 'react'
import Navbar from './assets/components/Navbar/Navbar'
import Hero from './assets/components/Hero/Hero'
import Programs from './assets/components/Programs/Programs'
import Title from './assets/components/Title/Title'
import About from './assets/components/About/About'
import Campus from './assets/components/Campus/Campus'
import Testimonials from './assets/components/Testimonials/Testimonials'
import Contact from './assets/components/Contact/Contact'
import Footer from './assets/components/Footer/Footer'

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <div className='container'>
        <Title subtitle='OUR PROGRAM' title='What We Offer' />
        <Programs />
        <About />
        <Title subtitle='Gallery' title='Campus Photos' />
        <Campus />
        <Title subtitle='TESTIMONIALS' title='What Student Says' />
        <Testimonials />
        <Title subtitle='Contact Us' title='Get in Touch' />
        <Contact />
        <Footer />
      </div>
    </div>
  )
}

export default App
