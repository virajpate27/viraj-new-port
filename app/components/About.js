
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  ShoppingCart,
  Palette,
  Search,
  BriefcaseBusiness,
} from "lucide-react";

import styles from "./About.module.css";

const services = [
  {
    icon: Code2,
    title: "Website Development",
    description: "Modern, responsive and high-performing websites.",
  },
  {
    icon: ShoppingCart,
    title: "Ecommerce Development",
    description: "Custom Shopify and WooCommerce solutions.",
  },
  {
    icon: Palette,
    title: "UI/UX & Graphic Design",
    description: "Creative designs focused on user experience.",
  },
  {
    icon: Search,
    title: "SEO Optimization",
    description: "Helping businesses improve online visibility.",
  },
];

export default function About() {
  return (
    <section className={styles.about} id="about">

      <div className={styles.container}>

        {/* Section Heading */}
        <motion.div
          className={styles.sectionHeader}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className={styles.sectionLabel}>
            <BriefcaseBusiness size={16} />
            ABOUT ME
          </span>

          <h2>
            Turning Ideas Into
            <span> Digital Experiences.</span>
          </h2>

          <p>
            Get to know the person behind the pixels and code.
          </p>
        </motion.div>

        {/* Main About Content */}
        <div className={styles.aboutGrid}>

          {/* Left Side */}
          <motion.div
            className={styles.aboutContent}
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3>
              Hi, I'm <span>Viraj Pate</span>
            </h3>

            <p className={styles.role}>
              Website Designer & Developer
            </p>

            <p className={styles.description}>
              I'm a passionate Website Designer and Developer
              with over 5 years of experience in creating
              stunning, user-friendly and high-performing websites.
            </p>

            <p className={styles.description}>
              I specialize in Ecommerce Website Development,
              with deep expertise in Shopify and WooCommerce.
              Over the years, I've successfully designed and
              developed 20+ Ecommerce websites across various
              industries, helping businesses establish a strong
              online presence.
            </p>

            <p className={styles.description}>
              As a freelance web developer, my mission is to
              help startups, entrepreneurs and businesses
              turn their ideas into powerful digital experiences
              through clean design, seamless functionality
              and a focus on results.
            </p>

            {/* Expertise List */}
            <div className={styles.expertise}>
              <div>
                <CheckCircle2 size={18} />
                Ecommerce Website Development
              </div>

              <div>
                <CheckCircle2 size={18} />
                Shopify & WooCommerce
              </div>

              <div>
                <CheckCircle2 size={18} />
                Responsive Website Design
              </div>

              <div>
                <CheckCircle2 size={18} />
                User-Friendly Experiences
              </div>
            </div>

            <Link href="#contact" className={styles.aboutBtn}>
              Let's Work Together
              <ArrowUpRight size={18} />
            </Link>
          </motion.div>

          {/* Right Side */}
          <motion.div
            className={styles.aboutVisual}
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >

            <div className={styles.experienceCard}>
              <div className={styles.experienceIcon}>
                <BriefcaseBusiness size={25} />
              </div>

              <h3>5+</h3>
              <p>Years of Experience</p>
            </div>

            <div className={styles.projectCard}>
              <div className={styles.projectIcon}>
                <ShoppingCart size={25} />
              </div>

              <h3>20+</h3>
              <p>Ecommerce Websites Developed</p>
            </div>

            <div className={styles.specialization}>
              <span>MY SPECIALIZATION</span>

              <div>
                <strong>Shopify</strong>
                <span>01</span>
              </div>

              <div>
                <strong>WooCommerce</strong>
                <span>02</span>
              </div>

              <div>
                <strong>Web Design</strong>
                <span>03</span>
              </div>

              <div>
                <strong>SEO</strong>
                <span>04</span>
              </div>
            </div>

          </motion.div>
        </div>

        {/* Service Highlights */}
        <div className={styles.serviceGrid}>
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                className={styles.serviceCard}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
              >
                <div className={styles.serviceIcon}>
                  <Icon size={24} />
                </div>

                <h4>{service.title}</h4>
                <p>{service.description}</p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
