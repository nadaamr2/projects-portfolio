import React, { useState } from 'react';

import styles from './services.module.css'
import { PiWarehouseDuotone } from "react-icons/pi";
import { IoSettingsOutline } from "react-icons/io5";
import { MdOutlineLocalShipping } from "react-icons/md";
export default function FlipServices() {
  const [flippedCards, setFlippedCards] = useState([false, false, false]);

  const handleFlip = (index) => {
    setFlippedCards((prev) => {
      const updated = [...prev];
      updated[index] = !updated[index];
      return updated;
    });
  };

  return (
    <section id="services" className={styles.Services}>
     <div className={styles.shadowRectangle}>

     </div>
      <div className="container">
        <div className="titleContainer">
          <p className="smallWord">OUR</p>
          <h2 className="bigWord">Services</h2>
        </div>

        <div className="row">
          {/* Card 1 */}
          <div className="col-md-4">
            <div className={styles.cardContainer} onClick={() => handleFlip(0)}>
            <div className={`${styles.flipCardInner} ${flippedCards[0] ? styles.flipped : ''}`}>
                <div className={styles.flipCardFront}>
                  <h2>Warehousing Solutions</h2>
                  <PiWarehouseDuotone className={styles.serviceIcon}/>
                  <p>Click For more info</p>
                </div>
                <div className={styles.flipCardBack}>
                  <p>Chainz provides flexible warehousing solutions to accommodate varying storage needs, ensuring the safety and integrity of your inventory. From short-term storage to long-term solutions, we tailor our services to meet the unique requirements of each client.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="col-md-4">
            <div className={styles.cardContainer} onClick={() => handleFlip(1)}>
            <div className={`${styles.flipCardInner} ${flippedCards[1] ? styles.flipped : ''}`}>
            <div className={styles.flipCardFront}>
                  <h2>Inventory Management System</h2>
                  <IoSettingsOutline className={styles.serviceIcon}/>
                  <p>Click For more info</p>
                </div>
                <div className={styles.flipCardBack}>
                  <p>Chainz offers an inventory management system that allows businesses to streamline their stock tracking processes. Our system leverages the latest technologies, providing real-time insights and inventory optimization tools. With Chainz, businesses can gain a competitive edge by efficiently managing their stock levels and reducing operational costs.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="col-md-4">
            <div className={styles.cardContainer} onClick={() => handleFlip(2)}>
            <div className={`${styles.flipCardInner} ${flippedCards[2] ? styles.flipped : ''}`}>
            <div className={styles.flipCardFront}>
                  <h2>Shipping Services</h2>
                  <MdOutlineLocalShipping className={styles.serviceIcon}/>
                  <p>Click For more info</p>
                </div>
                <div className={styles.flipCardBack}>
                  <p>Chainz offers nationwide shipping services with a commitment to reliability, efficiency, and cost-effectiveness. Our logistics team in partnership with reliable shipping companies ensure that your products reach their destination on time and in pristine condition.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}