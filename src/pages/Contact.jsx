import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setSent(false)
  }

  const validate = () => {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'Name is required'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) newErrors.email = 'Enter a valid email'
    if (!form.message.trim()) newErrors.message = 'Message is required'
    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validate()
    setErrors(newErrors)
    if (Object.keys(newErrors).length === 0) {
      setSent(true)
      setForm({ name: '', email: '', message: '' })
    }
  }

  return (
    <div>
      <h1>Contact Us</h1>
      <form className="task-form" onSubmit={handleSubmit}>
        <label>
          Name
          <input name="name" value={form.name} onChange={handleChange} />
        </label>
        {errors.name && <p className="error">{errors.name}</p>}

        <label>
          Email
          <input name="email" value={form.email} onChange={handleChange} />
        </label>
        {errors.email && <p className="error">{errors.email}</p>}

        <label>
          Message
          <textarea name="message" rows="5" value={form.message} onChange={handleChange} />
        </label>
        {errors.message && <p className="error">{errors.message}</p>}

        <button type="submit" className="btn btn-primary">Send Message</button>
        {sent && <p className="success">Thank you! Your message has been sent.</p>}
      </form>
    </div>
  )
}