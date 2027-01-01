
"use client";

import { motion } from "framer-motion";
import {
  ShoppingBag,
  Code2,
  Palette,
  Search,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

import styles from "./Skills.module.css";

const skillGroups = [
  {
    number: "01",
    title: "Ecommerce Platforms",
    description: "Building and managing online stores.",
    icon: ShoppingBag,
    skills: [
      "Shopify",
      "WooCommerce",
      "WordPress",
      "Ecommerce Development",
    ],
  },
  {
    number: "02",
    title: "Web Technologies",
    description: "Modern technologies for website development.",
    icon: Code2,
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Next.js",
      "Responsive Design",
    ],
  },
  {
    number: "03",
    title: "Design & Creativity",
    description: "Creating attractive digital experiences.",
    icon: Palette,
    skills: [
      "UI/UX Design",
      "Website Design",
      "Graphic Design",
      "Wireframing",
      "Prototyping",
    ],
  },
  {
    number: "04",
    title: "SEO & Optimization",
    description: "Improving website visibility and performance.",
    icon: Search,
    skills: [
      "On-Page SEO",
      "Technical SEO",
      "Keyword Research",
      "Website Optimization",
    ],
  },
];

export default function Skills() {
  return (
    <section className={styles.skills} id="skills">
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
            <Sparkles size={16} />
            MY EXPERTISE
          </div>

          <h2>
            Skills & <span>Technologies.</span>
          </h2>

          <p>
            The tools, technologies and creative skills
            I use to build meaningful digital experiences
            and powerful online businesses.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className={styles.grid}>
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.article
                key={group.number}
                className={styles.skillCard}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
              >
                <div className={styles.cardHeader}>
                  <div className={styles.iconBox}>
                    <Icon size={25} />
                  </div>

                  <span className={styles.number}>
                    {group.number}
                  </span>
                </div>

                <h3>{group.title}</h3>

                <p className={styles.description}>
                  {group.description}
                </p>

                <div className={styles.skillList}>
                  {group.skills.map((skill) => (
                    <span
                      className={styles.skillTag}
                      key={skill}
                    >
                      <CheckCircle2 size={14} />
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Highlight */}
        <motion.div
          className={styles.highlight}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <span className={styles.highlightLabel}>
              MY APPROACH
            </span>

            <h3>
              Design. Develop. <span>Deliver.</span>
            </h3>

            <p>
              Combining creativity, technology and business
              understanding to create websites that look
              great and work effectively.
            </p>
          </div>

          <div className={styles.highlightIcon}>
            <Code2 size={40} />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
