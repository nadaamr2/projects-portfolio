import styles from './home.module.css';
import { FaPlus } from 'react-icons/fa';
export default function Home(){
    return  <section id="home">
       <div className="row">
           <div className="col-md-7">
               <div className="title">
               <h1 className={styles.title}> From <span className={styles.titleBold}>efficient </span> warehousing to <span className={styles.titleBold}>innovative</span> inventory solutions, Chainz empowers your business to deliver <span className={styles.titleBold}>—on time, every time.</span></h1>
               </div>
               <div className={styles.buttonContainer}> 
               <a href="#services" className={styles.learnButton}> Learn More <FaPlus style={{ marginLeft: '8px' }} /></a>
               </div>
              
           </div>
           <div className="col-md-5">
                <div className={styles.imageContainer}>
                <img src="img/dashboard.jpg" alt="" className={styles.homeImage}/>
                </div>
              
           </div>
       </div>
    </section>
}