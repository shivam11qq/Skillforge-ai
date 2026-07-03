import React from 'react'
import './Hero.css'
import white_arrow from '../../assets/white-arrow.png'
import AiAssistantChat from "../AiAssistant/AiAssistantChat";

const Hero = ({ onOpenAssistant }) => {
  return (
    <div className='hero container'>
        <div className="hero-text">
            <h1>Master Future-Ready Tech Skills with AI-Powered Learning</h1>
            <br></br>
            <p>“Explore Web Development, AI, and Data Science through interactive courses with your personal AI learning assistant.”</p>
            
            
            <AiAssistantChat />
        </div>
      
    </div>
  )
}

export default Hero
