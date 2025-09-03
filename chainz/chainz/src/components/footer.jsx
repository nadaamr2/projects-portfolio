import styles from './footer.module.css';
import { FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { IoLocationSharp } from "react-icons/io5";
import { FaInstagram } from "react-icons/fa6";
export default function Footer(){
     return <div className={styles.Footer}>
        <div className="row">
            <div className="col-md-3">
                 {/* Logo */}
                 <img src="img/chainzlogo.png" className={styles.footerLogo} alt="" />
            </div>
            <div className="col-md-3">
                 <div className={styles.contactInfo}>
                    <p className={styles.footerTitle}> Contact Us </p>
                    <p className={styles.footerItem}> <FaPhoneAlt className={styles.icon}/>+201226009114 </p>
                    <p className={styles.footerItem}>  <MdEmail className={styles.icon}/> Email </p>
                 </div>
            </div>
            <div className="col-md-3">
                 {/* Our Location */}
                 <div className={styles.LocationInfo}>
                    <p className={styles.footerTitle}> Our Location </p>
                    <p className={styles.footerItem}> <IoLocationSharp className={styles.icon} /> Warehouse (E11/4), Industrial Area, New Cairo, Cairo </p>
                 </div>
 
            </div>
            <div className="col-md-2">
                 {/* Social Links */}
                 <p className={styles.instagram}> Visit Our Instagram</p>
                 <a href="https://www.instagram.com/chainzsolutions" target="_blank" rel="noopener noreferrer">
                        <FaInstagram className={styles.instaIcon} />
                </a>
                                    
            </div>

        </div>

     </div>
}