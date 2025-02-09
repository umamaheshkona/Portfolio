import React from "react";

import styles from "./Contact.module.css";

export const Contact = () =>{
    return (<footer id="Contacts" className={styles.container}>
        <div className={styles.text}>
            <h2>Contact</h2>
            <p>Feel free to reach out!</p>
        </div>
        <ul className={styles.links}>
            <li className={styles.link}>
                <img src="https://res.cloudinary.com/ddgfwbc69/image/upload/v1739083315/emailIcon_za9fnh.png" alt="Email-Icon"/>
                <a href="mailto:umamaheshkona9726@gmail.com">Gmail</a>
            </li>

            <li className={styles.link}>
                <img src="https://res.cloudinary.com/ddgfwbc69/image/upload/v1739083324/githubIcon_m8pwa6.png" alt="Github-Icon"/>
                <a href="https://github.com/umamaheshkona">GitHub</a>
            </li>

            <li className={styles.link}>
                <img src="https://res.cloudinary.com/ddgfwbc69/image/upload/v1739083324/linkedinIcon_gqkv0l.png" alt="Linkedin-Icon"/>
                <a href="https://www.linkedin.com/in/uma-mahesh-399ba9250?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app">Linkedin</a>
            </li>
        </ul>
    </footer>);
}