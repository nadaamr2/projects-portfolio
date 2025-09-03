import React from "react";
import Swal from 'sweetalert2'
import styles from './contact.module.css'

export default function Contact(){
    const onSubmit = async (event) => {
        event.preventDefault();
        const formData = new FormData(event.target);
    
        formData.append("access_key", "21a8a1e0-9ca5-4754-92c3-2f01a87fa97a");
    
        const object = Object.fromEntries(formData);
        const json = JSON.stringify(object);
    
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: json
        }).then((res) => res.json());
    
        if (res.success) {
            window.location.href = "/message";
          };
        
    }
   
   
   
   return <div>

        <section className={styles.contact}>
        <div className={styles.contactTitle}>
                   <h5> GET IN TOUCH WITH CHAINZ </h5>
                   <h3> WE'D LOVE TO HEAR FROM YOU! </h3>

                </div>
            <form onSubmit={onSubmit}>
              
               
                <div className="row">
                    <div className="col-md-6">
                    <div className={styles.inputbox}>
                    <label>Full Name</label>
                    <input type="text" className={styles.field} placeholder="Enter your name" name='name' required/>
                
                      </div>
                    </div>
                    <div className="col-md-6">
                    <div className={styles.inputbox}>
                    <label>Email Address</label>
                    <input type="email" className={styles.field} placeholder="Enter your email" name='email' required/>
                
                   </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col-md-6">
                    <div className={styles.inputbox}>
                    <label>Company Name</label>
                    <input type="text" className={styles.field} placeholder="Enter your company name" name='companyname' required/>
                
                      </div>
                    </div>
                    <div className="col-md-6">
                    <div className={styles.inputbox}>
                    <label>Phone Number</label>
                    <input type="tel" className={styles.field} placeholder="Enter your phone number" name='tel' required/>
                
                    </div>
                    </div>
                </div>
             
             
                <div className={styles.inputbox}>
                    <label>Your Message</label>
                    <textarea name="message" id="" className={styles.fieldmess}  placeholder="Enter your messaage" required></textarea>
                
                </div>
                <div className={styles.buttonContainer}>
                <button type="submit"> Send Message </button>
                </div>
           
           </form>
        </section>

    </div>
}