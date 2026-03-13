"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./Header.module.css";
import { motion } from "framer-motion";

export default function Header() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
            <div className={`container ${styles.nav}`}>
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <Link href="/" className={styles.logo}>
                        <Image src="/logo.png" alt="Bagah Project Logo" width={32} height={32} />
                        <span>Bagah<span className={styles.accent}>Project</span></span>
                    </Link>
                </motion.div>

                <motion.nav
                    className={styles.menu}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <Link href="#about" className={styles.menuItem}>About</Link>
                    <Link href="#projects" className={styles.menuItem}>Projects</Link>
                    <Link href="#community" className={styles.menuItem}>Community</Link>
                </motion.nav>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                >
                    <button className={styles.actionBtn}>Join Us</button>
                </motion.div>
            </div>
        </header>
    );
}
