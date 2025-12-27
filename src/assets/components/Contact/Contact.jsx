import React from 'react'
import './Contact.css'

const Contact = () => {
  const [result, setResult] = React.useState('')

  const onSubmit = async (event) => {
    event.preventDefault()
    setResult('Sending....')
    const formData = new FormData(event.target)

    formData.append('access_key', '127e03e7-0130-4317-b264-5a42384fb626')

    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: formData,
    })

    const data = await response.json()

    if (data.success) {
      setResult('Form Submitted Successfully')
      event.target.reset()
    } else {
      console.log('Error', data)
      setResult(data.message)
    }
  }

  return (
    <div className='contact'>
      <div className='contact-col'>
        <h3>Send us a message </h3>
        <p>
          Feel free to reach out through contact form or find our contact
          information below. Your feedback, questions, and suggestions are
          important to us as we strive to provide exceptional service to our
          university community.
        </p>
        <ul>
          <li>Contact@arjun.com</li>
          <li>+91 78435432435</li>
          <li>
            77 New Delhi <br />
            110037, Delhi
          </li>
        </ul>
      </div>
      <div className='contact-col'>
        <form onSubmit={onSubmit}>
          <label htmlFor=''>Name</label>
          <input
            type='text'
            name='name'
            placeholder='Enter your name'
            required
          />
          <label htmlFor=''>Phone Number</label>
          <input
            type='tel'
            name='phone'
            placeholder='Enter your mobile number'
            required
          />
          <label htmlFor=''>Write your messages here</label>
          <textarea
            name='message'
            rows='6'
            placeholder='Enter your message'
            required
          ></textarea>
          <button type='submit' className='btn dark-btn'>
            Submit Now →
          </button>
        </form>
        <span>{result}</span>
      </div>
    </div>
  )
}

export default Contact
