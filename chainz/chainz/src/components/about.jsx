import styles from './about.module.css'
import { FaCheck } from 'react-icons/fa'
import Carousel from './carousel'

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <header className="titleContainer">
        <p className="smallWord">KNOW MORE</p>
        <h2 className="bigWord">About Us</h2>
      </header>

      {/* Mission */}
      <section id="mission" aria-labelledby="about-mission-title" className={`row ${styles.missionContainer}`}>
        <div className="col-md-6">
          <h3 id="about-mission-title" className={styles.missionTitle}>Mission</h3>
          <p className={styles.missionDescription}>
            Our Mission is to transform warehousing and fulfillment through transparency, reliability, and tech-based
            solutions. We are a warehousing company based in Egypt, committed to providing comprehensive logistics and
            supply chain solutions for businesses of all sizes.
          </p>
        </div>
        <div className="col-md-6">
          {/* Replace placeholder with a figure/image later */}
          {/* <figure><img src="/img/mission.jpg" alt="…" loading="lazy" /></figure> */}
          Picture
        </div>
      </section>

      {/* Vision */}
      <section id="vision" aria-labelledby="about-vision-title" className={`row ${styles.missionContainer}`}>
        <div className="col-md-6">Picture</div>
        <div className="col-md-6">
          <h3 id="about-vision-title" className={styles.missionTitle}>Vision</h3>
          <p className={styles.missionDescription}>
            Our vision is to revolutionize the supply chain industry. Chainz offers a range of services, from our
            inventory management system to efficient warehousing and cost-effective shipping solutions.
          </p>
        </div>
      </section>

      {/* Values */}
      <section id="values" aria-labelledby="about-values-title" className={`row ${styles.visionContainer}`}>
        <div className="col-md-6">
          <h3 id="about-values-title" className={styles.visionTitle}>Our Values</h3>
          <ul className={styles.visionList}>
            <li>
              <FaCheck className={styles.listIcon} aria-hidden="true" />
              <span className={styles.listTitle}>Customer-Centric Service</span>
              <p>We put our clients first and design our solutions around their needs.</p>
            </li>
            <li>
              <FaCheck className={styles.listIcon} aria-hidden="true" />
              <span className={styles.listTitle}>Innovation in Every Step</span>
              <p>From our tech-driven IMS to our efficient warehousing processes, we’re always improving.</p>
            </li>
            <li>
              <FaCheck className={styles.listIcon} aria-hidden="true" />
              <span className={styles.listTitle}>Integrity and Transparency</span>
              <p>We believe in honest, clear communication and full visibility into your operations.</p>
            </li>
          </ul>
        </div>
        <div className="col-md-6">Picture</div>
      </section>

      {/* Team */}
      <section id="team" aria-labelledby="about-team-title" className={styles.teamContainer}>
        <header className="titleContainer">
          <p className="smallWord">MEET</p>
         <h2 className="bigWord">The Team</h2>
        </header>

        <div className={styles.team}>
          {/* Example card */}
          <article className={styles.member}>
            <div className={styles.memberImg}>
              <img src="img/daniel.jpeg" alt="Daniel Salama — CEO" className={styles.teamImg} loading="lazy" />
            </div>
            <div className={styles.memberDescription}>
              <h4 className={styles.memberName}>Daniel Salama</h4>
              <p className={styles.memberTitle}>CEO</p>
            </div>
          </article>
          {/* Repeat for others… (give each img alt: "Name — Role") */}
        </div>
      </section>

      {/* Clients */}
      <section id="clients" aria-labelledby="about-clients-title">
        <header className="titleContainer">
        <p className="smallWord">OUR</p>
         <h2 className="bigWord">Clients</h2>
        </header>
        <Carousel />
      </section>
    </section>
  )
}
