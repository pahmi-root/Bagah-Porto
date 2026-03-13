"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import styles from "./Hero.module.css";

export default function Hero() {
    return (
        <section id="home" className={`container ${styles.hero}`}>
            <div className={styles.glowBg}></div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
            >
                <h1 className={styles.title}>
                    Welcome to the <br />
                    <span className={`glow-text ${styles.highlight}`}>Bagah Project</span>
                </h1>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            >
                <p className={styles.subtitle}>
                    A thriving community of creative developers, designers, and innovators building modern, high-performance digital experiences for the future web.
                </p>
            </motion.div>

            <motion.div
                className={styles.actions}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
            >
                <a href="#projects" className={styles.primaryBtn}>
                    Explore Our Work <ArrowRight size={20} />
                </a>
            </motion.div>
        </section>
    );
}
