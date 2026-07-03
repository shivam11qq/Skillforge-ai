import React from 'react'
import './About.css'
import aboutImage from '../../assets/about image.avif'


const About = () => {
  return (
    <div className="about">
      <div className="about-left">
       <img src={aboutImage} alt="About Us" className='about-img'/>
       

      </div> 
     <div className="about-right">
        <h3>About Us</h3>
        <h2>Building Tomorrow's Tech Leaders Today</h2>
        <p>At SkillForge, we provide industry-focused training programs in Web Development, Artificial Intelligence, and Data Science. Our mission is to equip students with practical skills and real-world experience required to succeed in the modern technology industry.</p>
        <p>Through hands-on projects, expert mentorship, and interactive learning experiences, we help students develop problem-solving abilities and gain confidence in building innovative solutions.</p>
        <p>Whether you are a beginner starting your tech journey or a student looking to enhance your skills, our programs are designed to prepare you for internships, placements, and successful careers in technology.</p>

     </div>
    </div>
  )
}

export default About
