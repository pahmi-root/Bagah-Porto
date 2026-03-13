"use client";

import { motion } from "framer-motion";
import { Server, MonitorSmartphone, Code2 } from "lucide-react";
import Card from "@/components/ui/Card";
import styles from "./Projects.module.css";

const PROJECTS_DATA = [
    {
        title: "Bagah API",
        description: "A powerful web scraping REST API platform for seamless data extraction and integration. Built with performance and precision in mind.",
        icon: <Server size={48} />,
        tags: ["REST API", "Web Scraping", "Backend", "SaaS"],
        link: "http://bagahproject.com",
    },
    {
        title: "Mimisite",
        description: "A highly creative, dark-themed, and futuristic personal portfolio featuring interactive 3D elements and immersive animations.",
        icon: <MonitorSmartphone size={48} />,
        tags: ["Frontend", "UI/UX", "3D Animation", "Dark Mode"],
        link: "http://mimisite.rf.gd",
    },
    {
        title: "Bagah Photo Booth Systems",
        description: "Robust desktop applications and analytics platforms for physical photo booths, complete with live previews and dynamic overlays.",
        icon: <Code2 size={48} />,
        tags: ["Electron", "Desktop App", "Analytics", "React"],
        link: "#",
    }
];

export default function Projects() {
    return (
        <section id="projects" className={`container ${styles.projectsSection}`}>
            <motion.div
                className={styles.header}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5 }}
            >
                <h2 className={styles.title}>
                    Featured <span className="glow-text" style={{ color: "var(--primary-accent)" }}>Works</span>
                </h2>
                <p className={styles.subtitle}>
                    Discover the platforms, applications, and creative experiences built by our community.
                </p>
            </motion.div>

            <div className={styles.grid}>
                {PROJECTS_DATA.map((project, index) => (
                    <Card
                        key={project.title}
                        title={project.title}
                        description={project.description}
                        icon={project.icon}
                        tags={project.tags}
                        link={project.link}
                        delay={index * 0.2}
                    />
                ))}
            </div>
        </section>
    );
}
