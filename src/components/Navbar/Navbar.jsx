import React, {useState} from 'react';
import styles from "./Navbar.module.css";

import {getImageUrl} from "../../utils";


export const Navbar = () =>{
    const [menuOpen,setMenuOpen] = useState(false);

    return ( 
    <nav className={styles.navbar}>
        <a className={styles.title} href='/'>Portfolio</a>
        <div className={styles.menu}>
            <img 
                className={styles.menuBtn} 
                src={
                    menuOpen
                        ? "https://icons.veryicon.com/png/o/miscellaneous/supplier-navigation-bar-icon/close-111.png"
                        : "https://cdn-icons-png.flaticon.com/512/2311/2311531.png"
                    } 
                    alt="menu-button"
                    onClick={()=>setMenuOpen(!menuOpen)}
            />
            <ul className={`${styles.menuItems} ${menuOpen && styles.menuOpen}`}
            onClick={() => setMenuOpen(false)}>
                <li>
                    <a href='#about'>About</a>
                </li>
                <li>
                    <a href='#Experience'>Experience</a>
                </li>
                <li>
                    <a href='#Projects'>Projects</a>
                </li>
                <li>
                    <a href='#Contacts'>Contacts</a>
                </li>
            </ul>
        </div>
    </nav>
    );
}
