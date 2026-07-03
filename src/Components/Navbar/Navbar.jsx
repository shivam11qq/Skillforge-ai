import React, { useEffect } from 'react'
import { useState } from 'react'
import './Navbar.css'
import  logo from '../../assets/SkillForgeAI.png'
import menu_icon from '../../assets/menu-icon.png'
import { Link } from 'react-scroll'
import { FaGraduationCap } from 'react-icons/fa';


const Navbar = () => {
   
  const[sticky, setSticky] =useState(false);

  
  useEffect(() =>{
    window.addEventListener('scroll', () => {
      window.scrollY > 50 ? setSticky(true) : setSticky(false);
    });
  }, []);

  const [mobileMenu, setMobileMenu] = useState(false);
  const toggleMenu = () => {
    setMobileMenu(!mobileMenu);
  }


  return (
  <nav className={`container ${sticky ? 'dark-nav' : ''}`}>
     <div className="logo">
  <FaGraduationCap className="logo-icon" />
  <span>SkillForge AI</span>
</div>
      <ul className={mobileMenu ? 'hide-mobile-menu' : ''}>
        <li><Link to='hero' smooth={true} offset={0} duration={500}>Home</Link></li>
        <li><Link to='program' smooth={true} offset={-260} duration={500}>Program</Link></li>
        <li><Link to='about' smooth={true} offset={-150} duration={500}>About us</Link></li>
        <li><Link to='campus' smooth={true} offset={-260} duration={500}>Campus</Link></li>
        <li><Link to='testimonials' smooth={true} offset={-260} duration={500}>Testimonials</Link></li>
        <li><Link to='Contact' smooth={true} offset={-260} duration={500} className="btn">Contact us</Link></li>
      </ul>
  <img src={menu_icon} alt="" className="menu-icon" onClick={toggleMenu}/>
  </nav>
  )
}

export default Navbar
