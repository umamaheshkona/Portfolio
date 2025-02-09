import React from 'react';
import styles from "./Hero.module.css";
import { getImageUrl } from '../../utils';

export const Hero = () => {
    return <section className={styles.container}>
        <div className={styles.content}>
            <h1 className={styles.title}>Hi, I'm Mahamahi</h1>
            <p className={styles.description}>I am a full stact web developer with node js having 13 days Experience</p>
            <a href='mailto:umamaheshkoan9726@gmail.com' className={styles.contactBtn} >Contact me</a>
        </div>
        <img className={styles.heroImg} src='https://res.cloudinary.com/ddgfwbc69/image/upload/v1739074872/cropped_image_1_pkoeji.png'/>
        <div className={styles.topBlur}/>
        <div className={styles.bottomBlur}/>
    </section>;
};