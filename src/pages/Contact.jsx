import { motion } from 'framer-motion'
import { useState } from 'react'
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react'
import { sendInquiry } from '../api/contact'
import { useToast } from '../context/ToastContext'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const [expandedFaq, setExpandedFaq] = useState(null)
  const { showToast } = useToast()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    // Clear error when user starts typing
    if (error) setError(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setIsLoading(true)

    try {
      const response = await sendInquiry(formData)
      
      if (response.success) {
        setIsSubmitted(true)
        showToast(response.message || 'Your inquiry has been sent successfully!', 'success')
        
        // Reset form after 5 seconds
        setTimeout(() => {
          setIsSubmitted(false)
          setFormData({ name: '', email: '', subject: '', message: '' })
        }, 5000)
      } else {
        throw new Error(response.message || 'Failed to send inquiry')
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to send your inquiry. Please try again later.'
      setError(errorMessage)
      showToast(errorMessage, 'error')
    } finally {
      setIsLoading(false)
    }
  }

  const toggleFaq = (index) => {
    setExpandedFaq(expandedFaq === index ? null : index)
  }

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Address',
      details: 'Office No. 301, Capital Technology Park, Park Road, Near COMSATS, Islamabad – 45550, Pakistan'
    },
    {
      icon: Phone,
      title: 'Phone',
      details: '+92 3365116800\n+92 3061380308'
    },
    {
      icon: Mail,
      title: 'Email',
      details: 'info@tgdplanet.com'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-primary-600 text-white py-20">
        <div className="container-custom">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Contact Us
            </h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Get in touch with us. We'd love to hear from you and answer any questions you may have.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="bg-white p-8 rounded-xl shadow-lg">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                  Send us a Message
                </h2>
                
                {isSubmitted ? (
                  <motion.div
                    className="text-center py-8"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">
                      Message Sent Successfully!
                    </h3>
                    <p className="text-gray-600">
                      Thank you for contacting us. We'll get back to you soon.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Error Message */}
                    {error && (
                      <motion.div
                        className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start text-red-700"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                      >
                        <AlertCircle className="h-5 w-5 mr-3 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="font-medium">Error</p>
                          <p className="text-sm">{error}</p>
                        </div>
                      </motion.div>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          placeholder="Your full name"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          placeholder="your.email@example.com"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                        Subject *
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="What's this about?"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={6}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                        placeholder="Tell us more about your inquiry..."
                      />
                    </div>
                    
                    <motion.button
                      type="submit"
                      disabled={isLoading}
                      className="w-full btn-primary flex items-center justify-center space-x-2 disabled:opacity-70 disabled:cursor-not-allowed"
                      whileHover={!isLoading ? { scale: 1.02 } : {}}
                      whileTap={!isLoading ? { scale: 0.98 } : {}}
                    >
                      {isLoading ? (
                        <>
                          <Loader2 size={20} className="animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <Send size={20} />
                          <span>Send Message</span>
                        </>
                      )}
                    </motion.button>
                  </form>
                )}
              </div>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-6">
                    Get in Touch
                  </h2>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    Have questions about 1-on-1 coaching, our courses, training, group consulting, or corporate solutions? Our team is ready to guide you.
                  </p>
                </div>

                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <motion.div
                      key={info.title}
                      className="flex items-start space-x-4"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <div className="bg-primary-100 p-3 rounded-lg">
                        <info.icon className="h-6 w-6 text-primary-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800 mb-1">
                          {info.title}
                        </h3>
                        <p className="text-gray-600 whitespace-pre-line">
                          {info.details}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-600">
              Quick answers to common questions
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            <div className="space-y-6">
              {[
                {
                  question: "What is TGD?",
                  answer: "TGD is a global capability-building platform that empowers individuals, professionals, and organizations with practical digital skills, effective systems, and real-world expertise - so everyone can succeed and thrive in today's competitive global economy."
                },
                {
                  question: "Who can benefit from your courses and trainings?",
                  answer: "Individuals who want to build new skills and advance their careers. Professionals looking to stay ahead in digital transformation and leadership. Organizations and teams aim to improve performance and adapt to the global digital economy. \n\nNo matter your starting point, we have practical solutions to help you Transform, Grow and Digitalize."
                },
                {
                  question: "What types of learning options do you offer?",
                  answer: "Self-paced online courses.\nLive and on-demand training.\nPersonalized 1-on-1 coaching (including sessions with our CEO).\nGroup consulting and corporate training programs."
                },
                {
                  question: "How do I know if your programs are right for me?",
                  answer: "Most of our courses and training courses are designed for practical, real-world applications - no prior advanced experience is required for entry-level or intermediate programs. For more specialized or executive paths, we recommend booking a consultation so we can guide you to the best fit."
                },
                {
                  question: "Can organizations book training for their teams?",
                  answer: "Yes, absolutely. We offer customized corporate solutions, group consulting, and bulk training programs tailored to your company's goals. Contact our team to discuss your needs and request a demo."
                },
                {
                  question: "How can I get personalized guidance?",
                  answer: "You can book 1-on-1 coaching sessions directly with our experts, including exclusive sessions with CEO Sheikh Ishtiaq. Simply reach out via our Contact page or select the coaching option during registration."
                },
                {
                  question: "Are certificates provided upon completion?",
                  answer: "Yes. Upon successful completion of most courses and training, you receive a digital certificate from TGD - a recognized credential to showcase your new skills and growth."
                },
                {
                  question: "How do I get started?",
                  answer: "It's simple:\n\nExplore our courses and programs.\nChoose the option that matches your goals.\nSign up and begin your transformation journey today."
                },
                {
                  question: "What payment methods do you accept?",
                  answer: "We accept major credit/debit cards, secure online transfers, and popular digital wallets, making it easy for individuals and organizations worldwide to invest in their growth."
                },
                {
                  question: "Is there a money-back guarantee?",
                  answer: "Yes, most of our courses and programs come with a satisfaction guarantee. If you're not fully satisfied within the specified period, contact us for a hassle-free refund."
                },
                {
                  question: "Can I access courses on mobile devices?",
                  answer: "Absolutely. Our platform is fully mobile-responsive, so you can learn anytime, anywhere on your phone, tablet, or computer, fitting seamlessly into your busy professional life."
                },
                {
                  question: "How long do I have access to the course materials?",
                  answer: "Once enrolled, you get lifetime access to the course content (including updates), so you can revisit lessons, refresh skills, and continue growing at your own pace."
                },
                {
                  question: "Do you offer group discounts or corporate pricing?",
                  answer: "Yes, we provide special pricing for teams, companies, and bulk enrollments."
                }
              ].map((faq, index) => (
                <motion.div
                  key={index}
                  className="bg-gray-50 p-6 rounded-xl cursor-pointer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  onClick={() => toggleFaq(index)}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-gray-800">
                      {faq.question}
                    </h3>
                    <motion.div
                      animate={{ rotate: expandedFaq === index ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </motion.div>
                  </div>
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ 
                      height: expandedFaq === index ? 'auto' : 0,
                      opacity: expandedFaq === index ? 1 : 0
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="text-gray-600 mt-3 whitespace-pre-line">
                      {faq.answer}
                    </p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
