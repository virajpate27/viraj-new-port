
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  ArrowUpRight,
  ExternalLink,
  ShoppingBag,
  Building2,
  Palette,
  Layers3,
} from "lucide-react";

import styles from "./Projects.module.css";

const projects = [
  {
    id: 1,
    name: "Luxe Store",
    category: "Ecommerce",
    type: "Luxury Fashion Store",
    description:
      "A premium online shopping experience designed for a modern luxury fashion brand.",
    technology: ["Shopify", "Liquid", "CSS"],
    visual: "luxe",
    number: "01",
  },
  {
    id: 2,
    name: "Urban Fashion",
    category: "Ecommerce",
    type: "Fashion Ecommerce",
    description:
      "A stylish ecommerce platform with a clean product layout and seamless shopping experience.",
    technology: ["WooCommerce", "WordPress", "CSS"],
    visual: "urban",
    number: "02",
  },
  {
    id: 3,
    name: "Pure Organics",
    category: "Ecommerce",
    type: "Organic Products Store",
    description:
      "A natural and minimal ecommerce storefront for organic products and lifestyle essentials.",
    technology: ["Shopify", "Liquid", "JavaScript"],
    visual: "organic",
    number: "03",
  },
  {
    id: 4,
    name: "Creative Agency",
    category: "Business",
    type: "Agency Website",
    description:
      "A professional agency website focused on brand presentation and lead generation.",
    technology: ["WordPress", "Elementor", "CSS"],
    visual: "agency",
    number: "04",
  },
  {
    id: 5,
    name: "Tech Solutions",
    category: "Business",
    type: "Technology Website",
    description:
      "A modern business website presenting technology services with a clean digital interface.",
    technology: ["Next.js", "JavaScript", "CSS"],
    visual: "tech",
    number: "05",
  },
  {
    id: 6,
    name: "Brand Identity",
    category: "UI/UX",
    type: "Digital Design Concept",
    description:
      "A creative digital design concept focused on typography, visual consistency and usability.",
    technology: ["Figma", "UI/UX", "Prototyping"],
    visual: "brand",
    number: "06",
  },
];

const filters = ["All", "Ecommerce", "Business", "UI/UX"];

const visualContent = {
  luxe: {
    eyebrow: "NEW COLLECTION",
    title: "LESS IS\nMORE.",
    subtitle: "THE ART OF STYLE",
    theme: "luxe",
  },
  urban: {
    eyebrow: "URBAN ESSENTIALS",
    title: "OWN YOUR\nSTYLE.",
    subtitle: "EXPLORE THE COLLECTION",
    theme: "urban",
  },
  organic: {
    eyebrow: "NATURALLY BETTER",
    title: "PURE\nLIVING.",
    subtitle: "BACK TO NATURE",
    theme: "organic",
  },
  agency: {
    eyebrow: "CREATIVE STUDIO",
    title: "THINK.\nCREATE.",
    subtitle: "BUILD YOUR BRAND",
    theme: "agency",
  },
  tech: {
    eyebrow: "DIGITAL INNOVATION",
    title: "FUTURE\nSTARTS NOW.",
    subtitle: "TECHNOLOGY FOR BUSINESS",
    theme: "tech",
  },
  brand: {
    eyebrow: "DESIGN CONCEPT",
    title: "CREATE\nIMPACT.",
    subtitle: "DESIGN WITH PURPOSE",
    theme: "brand",
  },
};

function ProjectVisual({ project }) {
  const visual = visualContent[project.visual];

  return (
    <div className={`${styles.visual} ${styles[visual.theme]}`}>
      <div className={styles.mockBrowser}>
        <div className={styles.browserBar}>
          <div className={styles.browserDots}>
            <span></span>
            <span></span>
            <span></span>
          </div>
          <div className={styles.browserAddress}>
            demo-project.com
          </div>
        </div>

        <div className={styles.mockContent}>
          <div className={styles.mockEyebrow}>
            {visual.eyebrow}
          </div>

          <div className={styles.mockTitle}>
            {visual.title.split("\n").map((line) => (
              <span key={line}>{line}</span>
            ))}
          </div>

          <div className={styles.mockSubtitle}>
            {visual.subtitle}
          </div>

          <div className={styles.mockShape}>
            <span>{project.number}</span>
          </div>

          <div className={styles.mockButton}>
            EXPLORE MORE ↗
          </div>
        </div>
      </div>

      <span className={styles.demoLabel}>DEMO DESIGN</span>
    </div>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeFilter
        );

  return (
    <section className={styles.projects} id="projects">
      <div className={styles.container}>

        {/* Heading */}
        <motion.div
          className={styles.heading}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className={styles.label}>
            <Layers3 size={16} />
            MY PORTFOLIO
          </div>

          <h2>
            My Recent <span>Projects.</span>
          </h2>

          <p>
            A showcase of creative concepts and digital
            experiences across ecommerce, business websites
            and design.
          </p>
        </motion.div>

        {/* Category Filters */}
        <div className={styles.filters}>
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`${styles.filterBtn} ${
                activeFilter === filter
                  ? styles.activeFilter
                  : ""
              }`}
              aria-pressed={activeFilter === filter}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <motion.div layout className={styles.grid}>
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                layout
                key={project.id}
                className={styles.projectCard}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
              >
                <ProjectVisual project={project} />

                <div className={styles.projectInfo}>

                  <div className={styles.projectMeta}>
                    <span>{project.category}</span>
                    <span>{project.number}</span>
                  </div>

                  <h3>{project.name}</h3>

                  <p className={styles.projectType}>
                    {project.type}
                  </p>

                  <p className={styles.projectDescription}>
                    {project.description}
                  </p>

                  <div className={styles.technologies}>
                    {project.technology.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>

                  <Link
                    href="#contact"
                    className={styles.projectLink}
                    aria-label={`Discuss a project like ${project.name}`}
                  >
                    Discuss Similar Project
                    <ArrowUpRight size={17} />
                  </Link>

                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className={styles.bottomCta}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <span>HAVE AN IDEA?</span>
            <h3>Let's build something great together.</h3>
            <p>
              Have a project in mind? Let's turn your
              vision into a digital experience.
            </p>
          </div>

          <Link href="#contact" className={styles.ctaButton}>
            Start a Project
            <ExternalLink size={17} />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
