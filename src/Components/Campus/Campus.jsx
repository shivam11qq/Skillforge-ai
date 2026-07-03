import React from 'react'
import './Campus.css'
import gallery_1 from '../../assets/campus1.jpeg';
import gallery_2 from '../../assets/campus2.jpeg';
import gallery_3 from '../../assets/campus3.jpeg';
import gallery_4 from '../../assets/campus4.jpeg';




const Campus = () => {
  return (
    <div className='campus'>
        <div className="gallery">
            <img src={gallery_1} alt="Gallery 1" />
            <img src={gallery_2} alt="Gallery 2" />
            <img src={gallery_3} alt="Gallery 3" />
            <img src={gallery_4} alt="Gallery 4" />

            
             
        </div>
       
       
      
    </div>
  )
}

export default Campus
