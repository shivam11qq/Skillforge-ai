import React, { useRef } from 'react'
import './Testimonials.css'
import next_icon from '../../assets/next-icon.png'
import back_icon from '../../assets/back-icon.png'
import user_1 from '../../assets/user-1.png'
import user_2 from '../../assets/user-2.png'
import user_3 from '../../assets/user-3.png'



const Testimonials = () => {

     const slider = useRef();
const tx = useRef(0);

const slideForward = () => {
    if(tx.current > -66.6){
        tx.current -= 33.3;
    }

    slider.current.style.transform =
        `translateX(${tx.current}%)`;
}

const slideBackward = () => {
    if(tx.current < 0){
        tx.current += 33.3;
    }

    slider.current.style.transform =
        `translateX(${tx.current}%)`;
}



  return (
    <div className="testimonials">
      <img
    src={next_icon}
    alt="Next"
    className="next-btn"
    onClick={slideForward}
/>

<img
    src={back_icon}
    alt="Back"
    className="back-btn"
    onClick={slideBackward}
/>
        <div className="slider">
            <ul ref={slider}>
                <li>
                    <div className="slide">
                        <div className="user-info">
                            <img src={user_1} alt="User 1" className="user-image" />
                            <div>
                                <h3>chiara </h3>
                             <span>Edusity,USA</span>
                            </div>
                        </div>
                        <p>"The Web Development program at SkillForge helped me build strong skills in HTML, CSS, JavaScript, and React. The practical projects and guidance from faculty members boosted my confidence."</p>
                    </div>
                </li>
                <li>
                    <div className="slide">
                        <div className="user-info">
                            <img src={user_2} alt="User 2" className="user-image" />
                            <div>
                                <h3>George Brown</h3>
                             <span>Edusity,USA</span>
                            </div>
                        </div>
                        <p>"Studying Artificial Intelligence at SkillForge has been an incredible experience. The curriculum is industry-oriented, and the faculty members are highly supportive."</p>
                    </div>
                </li><li>
                    <div className="slide">
                        <div className="user-info">
                            <img src={user_3} alt="User 3" className="user-image" />
                            <div>
                                <h3>Sarah Davis</h3>
                             <span>Edusity,USA</span>
                            </div>
                        </div>
                        <p>"The Data Science course provided me with hands-on experience in Python, data analysis, and machine learning. The learning environment at SkillForge is truly inspiring."</p>
                    </div>
                </li>
            </ul>
        </div>
    </div>
  )
}

export default Testimonials
