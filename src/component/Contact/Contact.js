import React from 'react'
import './contact.css'

const Contact = () => {
  return (
    
    <div className='contact'>

      <div className='contact-1'>
        <h1>Get in Touch</h1>
        <p>Have a question, want to collaborate, or just want to say hello? Feel free to 
          reach out to me using the contact form below or connect with me on social media. 
          I'm always excited to hear from you and explore new opportunities together !

</p>
      </div>
      <div className='contact-form'>
        <form >
          <input type="Name" />Name<br />
          <input type="Email" />Email<br />
          <input type="Massage" />Massage<br />
          <button>submit</button>
          
        </form>
      </div>
    </div>
  )
}

export default Contact
