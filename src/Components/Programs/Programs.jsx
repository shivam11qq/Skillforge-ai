import React from 'react'
import './Programs.css'
import program1 from '../../assets/images.jpeg'
import program2 from '../../assets/ai.jpeg'
import program3 from '../../assets/new.jpeg'
import program1_icon from '../../assets/icon1.jpeg'
import program2_icon from '../../assets/icon2.png'
import program3_icon from '../../assets/icon3.png'



const Programs = () => {
  return (
    <div className="programs">
        <div className="program">
        <img src={program1} alt="Program 1" />
         <div className="caption">
        <img src={program1_icon} alt="Program 1" />
          <p>WEB DEVELOPMENT</p>
         </div>
        </div>
        <div className="program">
        <img src={program2} alt="Program 2" />
         <div className="caption">
       <img src={program2_icon} alt="Program 2" />
          <p>AI</p>
         </div>
        </div>
        <div className="program">
       <img src={program3} alt="Program 3" />
         <div className="caption">
          <img src={program3_icon} alt="Program 3" />
          <p>DATA SCIENCE</p>
         </div>
        </div>
      
    </div>
  )
}

export default Programs
