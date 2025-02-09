import React from "react";
import { getImageUrl } from "../../utils";
import styles from "./About.module.css";
export const About = ()=>{
    return (
        <section className={styles.container} id="about">
            <h2 className={styles.title}>About</h2>
            <div className={styles.content}>
                <img 
                    src="https://res.cloudinary.com/ddgfwbc69/image/upload/v1739088543/WhatsApp_Image_2025-02-09_at_13.36.15_3b98392e-removebg_fm7wj4.png"
                    alt="Me with suite"
                    className={styles.aboutImage}
                />
                <ul className={styles.aboutItems}>
                    <li className={styles.aboutItem}>
                        <img src="https://res.cloudinary.com/ddgfwbc69/image/upload/v1738990091/cursorIcon_hmuc4a.png" alt="cursor1"/>
                        <div className={styles.aboutItemText}>
                            <h3>Frontend Developer</h3>
                            <p>I'm a frontend developer with experience in building responsive and optimized sites</p>
                        </div>
                    </li>
                    <li className={styles.aboutItem}>
                        <img src="https://res.cloudinary.com/ddgfwbc69/image/upload/v1738990091/serverIcon_vwm2pq.png" alt="cursor2"/>
                        <div className={styles.aboutItemText}>
                            <h3>Backend Developer</h3>
                            <p>I have experience developing fast and optimised APIs</p>
                        </div>
                    </li>
                    <li className={styles.aboutItem}>
                        <img src="https://res.cloudinary.com/ddgfwbc69/image/upload/v1738990091/uiIcon_ld9br9.png" alt="cursor3"/>
                        <div className={styles.aboutItemText}>
                            <h3>UI Designer</h3>
                            <p>I have designed multiple landing pages and have created design systems as well</p>
                        </div>
                    </li>
                </ul>
            </div>
        </section>
    );
}