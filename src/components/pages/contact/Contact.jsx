import React from 'react'
import './contact.css'

const Contact = () => {
  return (
    <>
    <div className="pageC">
      <h1 className='heading'>Contact Us</h1>

      <form className="contact-form">
        <input type="text" placeholder=" Your UserName" />

        <input type="email" placeholder="Your Email" />

        <input type="password" placeholder="Your Password" />

        <textarea placeholder="Your Message"></textarea>

        <button>Send Message</button>
      </form>
    </div>
    </>
  )
}

export default Contact
