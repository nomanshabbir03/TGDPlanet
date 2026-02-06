import { motion } from 'framer-motion'
import { Target, Eye, Users, Award, BookOpen, Globe, Zap } from 'lucide-react'
import LazyImage from '../components/LazyImage'
import InstructorHero1 from '../assets/images/instructor-hero-3.png'
import InstructorHero2 from '../assets/images/instructor-hero-2.jpg'

const About = () => {
  const values = [
    {
      icon: Zap,
      title: 'Empowerment',
      description: 'We equip every individual and organization with tools and confidence to succeed in a digital world.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We deliver practical, high-quality skills, systems, and training that drive real results.'
    },
    {
      icon: Users,
      title: 'Inclusivity',
      description: 'We believe growth should be accessible to everyone, everywhere - no matter what the background or location.'
    },
    {
      icon: Target,
      title: 'Innovation',
      description: 'We stay ahead of global trends, embracing digital transformation to help you lead tomorrow.'
    }
  ]

  const team = [
    {
      name: 'Sheikh Ishtiaq',
      role: 'Senior Instructor',
      image: InstructorHero1,
      bio: 'Expert in personal development and media production with over 10 years of experience.',
      courses: ['Personal Grooming', 'Video Editing', 'Neurosmetic']
    },
    {
      name: 'Hafiz Abdul Manan',
      role: 'Lead Instructor',
      image: InstructorHero2,
      bio: 'Specialist in digital technologies and creative design with 8+ years of teaching experience.',
      courses: ['Graphic Designing', 'Artificial Intelligence (AI)', 'Digital Marketing']
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-primary-600 text-white py-20">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About TGD
            </h1>
            <p className="text-xl opacity-90 max-w-3xl mx-auto">
              Empowering the next generation with cutting-edge skills and knowledge 
              for a successful future in the digital world.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white px-4 sm:px-6 lg:px-8">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center mb-6">
                <Target className="h-12 w-12 text-primary-600 mr-4" />
                <h2 className="text-3xl font-bold text-gray-800">Our Mission</h2>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed">
                To empower individuals, professionals, and organizations worldwide with practical digital skills, effective systems, and real expertise — so everyone can thrive and succeed in the global economy.
              </p>
            </motion.div>

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center mb-6">
                <Eye className="h-12 w-12 text-primary-600 mr-4" />
                <h2 className="text-3xl font-bold text-gray-800">Our Vision</h2>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed">
                To world where every person and organization is fully equipped to transform, grow, and lead confidently in the digital age.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gray-50 px-4 sm:px-6 lg:px-8">
        <div className="container-custom">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Our Values
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              At TGD, we are guided by Empowerment, Excellence, Inclusivity, Innovation, and Integrity - driving every course, training, and consultation to help you truly Transform. Grow. Digitalize.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <value.icon className="h-12 w-12 text-primary-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white px-4 sm:px-6 lg:px-8">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                Our Story
              </h2>
            </motion.div>

            <motion.div
              className="prose prose-lg max-w-none"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                TGD Planet was born from a simple belief: in today's fast-changing digital world, everyone deserves the chance to succeed - no matter where they start.

We saw talented people and organizations held back by outdated skills, complicated systems, and limited access to real-world expertise. So, we created a global platform to change that.

              </p>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Through practical courses, expert training, personalized 1-on-1 coaching, and powerful group consulting, we help individuals transform their careers, teams grow stronger, and businesses thrive in the global economy.
                Our mission is clear: empower you to Transform, Grow, and Digitalize - confidently and successfully.

              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-primary-50 px-4 sm:px-6 lg:px-8">
        <div className="container-custom">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Our Leadership Team
            </h2>
            {/* <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our Leadership team 
            </p> */}
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                className="bg-white p-8 rounded-xl shadow-lg text-center hover:shadow-xl transition-shadow duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="flex justify-center mb-6 -mt-16">
                  <div className="relative">
                    <div className="w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-white shadow-2xl bg-white">
                      <LazyImage
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full rounded-lg"
                        width="100%"
                        height="100%"
                      />
                    </div>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {member.name}
                </h3>
                <p className="text-primary-600 font-semibold mb-4">
                  {member.role}
                </p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {member.bio}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-primary-600">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center text-white"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Your Growth Starts Here - Join Today
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Connect with thousands who are already leveling up their skills and careers in the digital economy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {/* Both buttons use btn-primary */}
              <a href="/courses" className="btn-primary">
                Discover Your Next Skill
              </a>
              <a href="/contact" className="btn-primary">
                Request a Demo
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default About
