"use client";

import { Github, Twitter, Mail } from "lucide-react";
import Image from "next/image";
import styles from "./Footer.module.css";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.container}`}>
                <div className={styles.logo}>
                    <Image src="/logo.png" alt="Bagah Project Logo" width={28} height={28} />
                    <span>Bagah<span className={styles.accent}>Project</span></span>
                </div>

                <div className={styles.socials}>
                    <a href="#" className={styles.socialIcon} aria-label="Github"><Github size={20} /></a>
                    <a href="#" className={styles.socialIcon} aria-label="Twitter"><Twitter size={20} /></a>
                    <a href="#" className={styles.socialIcon} aria-label="Email"><Mail size={20} /></a>
                </div>

                <div className={styles.copyright}>
                    &copy; {currentYear} Bagah Project Community. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
