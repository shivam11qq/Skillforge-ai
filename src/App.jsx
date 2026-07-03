import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import Hero from './Components/Hero/Hero'
import Programs from './Components/Programs/Programs'
import Title from './Components/Title/Title'
import About from './Components/About/About'
import Campus from './Components/Campus/Campus'
import Testimonials from './Components/Testimonials/Testimonials'
import Contact from './Components/Contact/Contact'
import Footer from './Components/Footer/Footer'

function App() {
  return (
    <div>
      <Navbar />
      <Hero />

      <Title
        subTitle='Our Programs'
        title='Choose your career path and start learning Today!'
      />
      <Programs />

      <About />

      <Title
        subTitle='GALLERY'
        title='A Glimpse of Our Campus and Student Life'
      />
      <Campus />

      <Title
        subTitle='TESTIMONIALS'
        title='What Our Students Says'
      />
      <Testimonials />

      <Title
        subTitle='CONTACT SkillForge AI'
        title='Reach Out for More Information'
      />
      <Contact />

      <Footer />
    </div>
  )
}

export default App


































































