
import { useState } from 'react';
import { useEffect } from 'react';
import styles from './navigation.module.css';
import { FaBars } from "react-icons/fa";

import Logo from "../assets/chainzlogo.png"


export default function Navigation(){
   const[isOpen, setIsOpen] = useState(false);
   const toggleMenu =() =>{
    console.log("nada");
     setIsOpen((isOpen) => !isOpen);

   };
   const [activeLink, setActiveLink] = useState("home");
   useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "services", "about"];
      const scrollPosition = window.scrollY + 100; // Adjust offset if needed
  
      for (let section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveLink(section);
          }
        }
      }
    };
    if (window.location.pathname === "/contact") {
      setActiveLink("contact");
    }

  
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

   return <div>
     <nav className={`${styles.navbar} ${styles['navbar-default']}`}>
      <div className={styles.navContainer}>
        <div>
        
          <a>
            <img src={Logo} alt="" className={styles.logo}/>
           
          </a>{" "}
        </div>

        <div
      

        >
          <ul className={`${styles.navLinks} ${isOpen ? styles.showMenu : ''}`}>
            <li>
            <a
                href="/"
                className={activeLink === "home" ? styles.active : ""}
              >
                Home
              </a>
            </li>
            <li>
            <a
                href="#services"
                className={activeLink === "services" ? styles.active : ""}
              >
                Services
              </a>
            </li>
            <li>
            <a
              href="#about"
              className={activeLink === "about" ? styles.active : ""}
            >
              About
            </a>
            </li>
            <li>
            <a
              href="/contact"
              className={activeLink === "contact" ? styles.active : ""}
            >
              Contact
            </a>
            </li>
          
           
          </ul>
        </div>
        <div className={styles.icon} onClick={toggleMenu}>
      
           <FaBars />
        </div>

      </div>
    </nav>
   </div>
}