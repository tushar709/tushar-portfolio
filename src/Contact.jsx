
import { useState } from 'react'

function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: ''
  })

  const [status, setStatus] = useState('')

  // Handle input changes
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('Sending...')

    try {
      const response = await fetch(
        'https://formsubmit.co/ajax/tusharsen508@gmail.com',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            message: form.message,
            _subject: 'New Portfolio Contact Message',
            _template: 'table'
          })
        }
      )

      const data = await response.json()

      console.log('FormSubmit response:', data)

      if (
        !response.ok ||
        data.success === 'false' ||
        data.success === false
      ) {
        throw new Error(
          data.message || 'Message sending failed'
        )
      }

      // Success
      setStatus('success')

      // Clear form
      setForm({
        name: '',
        email: '',
        message: ''
      })

    } catch (error) {
      console.error('Contact form error:', error)
      setStatus('error')
    }
  }

  return (
    <section className="contact-section" id="contact">

      {/* Contact Heading */}
      <div className="contact-heading">

        <p className="section-tag">
          06 / GET IN TOUCH
        </p>

        <h2>
          Let's work<br />
          together<span>.</span>
        </h2>

        <p>
          Have an opportunity, an interesting project,
          or just want to connect? My inbox is always open.
        </p>

      </div>

      <div className="contact-grid">

        {/* Left Side - Contact Information */}
        <div className="contact-info">

          <div className="availability">
            <span className="availability-dot"></span>
            Open to AI/ML & Software Internships
          </div>

          <h3>
            Let's create something meaningful.
          </h3>

          <p className="contact-description">
            I'm always interested in learning,
            collaborating and building useful technology.
          </p>

          {/* Email */}
          <a
            href="mailto:tusharsen508@gmail.com"
            className="contact-email"
          >
            tusharsen508@gmail.com ↗
          </a>

          {/* Social Links */}
          <div className="social-links">

            <a
              href="https://github.com/tushar709"
              target="_blank"
              rel="noreferrer"
            >
              GitHub <span>↗</span>
            </a>

            <a
              href="https://www.linkedin.com/in/tushar-sen-1245bb351"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn <span>↗</span>
            </a>

            <a href="mailto:tusharsen508@gmail.com">
              Email <span>↗</span>
            </a>

          </div>

        </div>

        {/* Right Side - Contact Form */}
        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >

          {/* Name */}
          <label htmlFor="contact-name">
            Your Name
          </label>

          <input
            id="contact-name"
            type="text"
            name="name"
            placeholder="Enter your name"
            value={form.name}
            onChange={handleChange}
            required
          />

          {/* Email */}
          <label htmlFor="contact-email">
            Email Address
          </label>

          <input
            id="contact-email"
            type="email"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            required
          />

          {/* Message */}
          <label htmlFor="contact-message">
            Your Message
          </label>

          <textarea
            id="contact-message"
            name="message"
            placeholder="Tell me about your opportunity or project..."
            value={form.message}
            onChange={handleChange}
            rows="5"
            required
          />

          {/* Submit Button */}
          <button
            type="submit"
            disabled={status === 'Sending...'}
          >
            {status === 'Sending...'
              ? 'Sending...'
              : 'Send Message ↗'}
          </button>

          {/* Success Message */}
          {status === 'success' && (
            <div
              className="form-status success"
              role="status"
            >
              ✓ Message sent successfully!
              Thank you for reaching out.
            </div>
          )}

          {/* Error Message */}
          {status === 'error' && (
            <div
              className="form-status error"
              role="alert"
            >
              ✕ Message could not be sent.
              Please try again or email me directly.
            </div>
          )}

          {/* Loading Message */}
          {status === 'Sending...' && (
            <div
              className="form-status"
              role="status"
            >
              Sending your message. Please wait...
            </div>
          )}

        </form>

      </div>

    </section>
  )
}

export default Contact
