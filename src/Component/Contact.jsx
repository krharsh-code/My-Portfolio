"use client"

import { useState } from "react"
import { ToastContainer, toast } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    location: "",
    phone: "",
    message: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      await fetch(
        "https://script.google.com/macros/s/AKfycbx7vqcBv8JTU67FX4YkZkUENTxNnPvdNHfuywT-jkD7WfVbIJoKWJiJxFCjGPdMW2g5dw/exec",
        {
          method: "POST",
          mode: "no-cors",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      )

      const timestamp = new Date().toISOString()
      const formSubmitData = new FormData()
      formSubmitData.append("name", formData.name)
      formSubmitData.append("email", formData.email)
      formSubmitData.append("phone", formData.phone)
      formSubmitData.append("location", formData.location)
      formSubmitData.append("message", formData.message)
      formSubmitData.append("timestamp", timestamp)
      formSubmitData.append("_captcha", "false")
      formSubmitData.append("_subject", "New Submission from Web Form")
      formSubmitData.append("_template", "table")

      await fetch("https://formsubmit.co/harsh1223.be23@chitkarauniversity.edu.in", {
        method: "POST",
        body: formSubmitData,
      })

      toast.success("Message sent successfully!")
      setFormData({
        name: "",
        email: "",
        location: "",
        phone: "",
        message: "",
      })
    } catch (error) {
      toast.error("Error occurred: " + error.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
<div id="Contact" className=" w-full min-h-screen flex items-center justify-center  px-0 py-0">
      <div className="w-full max-w-3xl bg-gray-800/60 backdrop-blur-md border border-gray-700/50 rounded-2xl shadow-xl p-8 md:p-12">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-white mb-10">
          Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-400">Touch</span>
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                Full Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 
                           focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all duration-300"
                placeholder="Full Name"
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                Email Address *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 
                           focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all duration-300"
                placeholder="Email"
                required
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="location" className="block text-sm font-medium text-gray-300 mb-2">
                Location *
              </label>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 
                           focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all duration-300"
                placeholder="Your Location"
                required
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                Phone Number *
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 
                           focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all duration-300"
                placeholder="+91 "
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
              Message *
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              rows="6"
              className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 
                         focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all duration-300 resize-none"
              placeholder="Tell us how we can help you..."
              required
            />
          </div>

          <div className="flex items-center justify-between pt-4">
            <p className="text-sm text-gray-400">* Required fields</p>
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 
                         text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform 
                         hover:scale-105 focus:outline-none focus:ring-2 focus:ring-emerald-500 disabled:opacity-50 
                         disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>
          </div>
        </form>
      </div>

      <ToastContainer position="top-right" theme="dark" autoClose={5000} />
    </div>
  )
}

export default Contact