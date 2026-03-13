"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import styles from "./Card.module.css";
import React from "react";

interface CardProps {
    title: string;
    description: string;
    icon: React.ReactNode;
    tags: string[];
    link: string;
    delay?: number;
}

export default function Card({ title, description, icon, tags, link, delay = 0 }: CardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay }}
            className={styles.card}
        >
            <div className={styles.imageArea}>
                <div className={styles.iconWrapper}>{icon}</div>
            </div>
            <div className={styles.content}>
                <h3 className={styles.title}>{title}</h3>
                <p className={styles.description}>{description}</p>

                <div className={styles.tags}>
                    {tags.map(tag => (
                        <span key={tag} className={styles.tag}>{tag}</span>
                    ))}
                </div>

                <div className={styles.footer} style={{ marginTop: '1.5rem' }}>
                    <a href={link} target="_blank" rel="noreferrer" className={styles.linkBtn}>
                        Visit Site <ExternalLink size={16} />
                    </a>
                </div>
            </div>
        </motion.div>
    );
}
