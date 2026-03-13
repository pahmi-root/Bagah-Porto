"use client";

import { motion } from "framer-motion";
import styles from "./About.module.css";

export default function About() {
    return (
        <section id="community" className={`container ${styles.aboutSection}`}>
            <div className={styles.contentWrapper}>
                <motion.div
                    className={styles.textContent}
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className={styles.title}>
                        About <span className="glow-text" style={{ color: "var(--primary-accent)" }}>Our Community</span>
                    </h2>
                    <p className={styles.description}>
                        The Bagah Project is more than just a portfolio; it is a collective of passionate technologists, designers, and creators. We believe in open collaboration, continuous learning, and pushing the boundaries of what is possible on the web.
                    </p>
                    <p className={styles.description}>
                        From highly scalable APIs to immersive frontend experiences, we build tools that empower developers and businesses alike.
                    </p>

                    <div className={styles.stats}>
                        <div className={styles.statItem}>
                            <div className={styles.statValue}>10+</div>
                            <div className={styles.statLabel}>Active Projects</div>
                        </div>
                        <div className={styles.statItem}>
                            <div className={styles.statValue}>24/7</div>
                            <div className={styles.statLabel}>System Uptime</div>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    className={styles.visualContent}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.div
                        className={`${styles.floatingShape} ${styles.shape1}`}
                        animate={{
                            y: [0, -20, 0],
                            rotate: [0, 5, 0]
                        }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <motion.div
                        className={`${styles.floatingShape} ${styles.shape2}`}
                        animate={{
                            y: [0, 20, 0],
                            rotate: [45, 90, 45]
                        }}
                        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <motion.div
                        className={`${styles.floatingShape} ${styles.shape3}`}
                        animate={{
                            x: [0, 20, 0],
                            y: [0, 15, 0],
                            rotate: [0, -10, 0]
                        }}
                        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                    />
                </motion.div>
            </div>
        </section>
    );
}
