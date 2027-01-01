
"use client";

import { motion } from "framer-motion";
import Link from "next/link";

import {
  ArrowUpRight,
  BriefcaseBusiness,
  ShoppingCart,
  Code2,
  Search,
  Lightbulb,
  ClipboardList,
  Palette,
  Monitor,
  ShieldCheck,
  Rocket,
  CheckCircle2,
} from "lucide-react";

import styles from "./Experience.module.css";

const expertise = [
  {
    icon: ShoppingCart,
    title: "Ecommerce Development",
    description:
      "Creating customized online stores with a focus on usability and sales.",
  },
  {
    icon: Code2,
    title: "Website Development",
    description:
      "Developing responsive and high-performing websites for businesses.",
  },
  {
    icon: Palette,
    title: "Creative Design",
    description:
      "Designing visually appealing and user-friendly digital experiences.",
  },
];

const workSteps = [
  {
    number: "01",
    icon: Lightbulb,
    title: "Discovery & Research",
    description:
      "Understanding your business, target audience, goals and project requirements.",
  },
  {
    number: "02",
    icon: ClipboardList,
    title: "Planning & Strategy",
    description:
      "Defining website structure, features, content requirements and project roadmap.",
  },
  {
    number: "03",
    icon: Palette,
    title: "UI/UX Design",
    description:
      "Creating attractive layouts and intuitive interfaces for a better user experience.",
  },
  {
    number: "04",
    icon: Monitor,
    title: "Development",
    description:
      "Turning approved designs into responsive and functional websites.",
  },
  {
    number: "05",
    icon: ShieldCheck,
    title: "Testing & Optimization",
    description:
      "Checking website functionality, mobile responsiveness and performance.",
  },
  {
    number: "06",
    icon: Rocket,
    title: "Launch & Delivery",
    description:
      "Launching the website and completing the final project handover.",
  },
];

export default function Experience() {
  return (
    <section className={styles.experience} id="experience">

      <div className={styles.container}>

        {/* Experience Heading */}
        <motion.div
          className={styles.heading}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className={styles.label}>
            <BriefcaseBusiness size={16} />
            MY JOURNEY
          </div>

          <h2>
            Experience & <span>Expertise.</span>
          </h2>

          <p>
            Combining years of experience, creativity
            and technical expertise to deliver meaningful
            digital solutions for businesses.
          </p>
        </motion.div>

        {/* Professional Experience */}
        <div className={styles.experienceGrid}>

          <motion.div
            className={styles.experienceIntro}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className={styles.subLabel}>
              PROFESSIONAL BACKGROUND
            </span>

            <h3>
              Building Digital
              <span> Experiences</span>
              That Matter.
            </h3>

            <p>
              With over 5 years of experience in website
              design and development, I help businesses
              create powerful digital experiences that
              support their growth.
            </p>

            <p>
              My specialization in Ecommerce Development,
              Shopify and WooCommerce allows me to build
              customized online stores that combine
              attractive design with seamless functionality.
            </p>

            <div className={styles.experienceStats}>
              <div>
                <strong>5+</strong>
                <span>Years Experience</span>
              </div>

              <div>
                <strong>20+</strong>
                <span>Ecommerce Projects</span>
              </div>
            </div>

            <Link href="#contact" className={styles.contactLink}>
              Discuss Your Project
              <ArrowUpRight size={18} />
            </Link>
          </motion.div>

          {/* Expertise Cards */}
          <motion.div
            className={styles.expertiseList}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {expertise.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  className={styles.expertiseCard}
                  key={item.title}
                >
                  <div className={styles.expertiseIcon}>
                    <Icon size={23} />
                  </div>

                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>

                  <span className={styles.expertiseNumber}>
                    0{index + 1}
                  </span>
                </div>
              );
            })}
          </motion.div>

        </div>

        {/* Work Process Heading */}
        <motion.div
          className={styles.processHeading}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className={styles.label}>
            <CheckCircle2 size={16} />
            HOW I WORK
          </div>

          <h2>
            My Work <span>Process.</span>
          </h2>

          <p>
            A clear and structured approach to turning
            your ideas into successful digital projects.
          </p>
        </motion.div>

        {/* Process Grid */}
        <div className={styles.processGrid}>
          {workSteps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                className={styles.processCard}
                key={step.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
              >
                <div className={styles.processTop}>
                  <div className={styles.processIcon}>
                    <Icon size={23} />
                  </div>

                  <span>{step.number}</span>
                </div>

                <h3>{step.title}</h3>

                <p>{step.description}</p>

                <div className={styles.processLine}></div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Message */}
        <motion.div
          className={styles.bottomMessage}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <h3>Let's turn your idea into reality.</h3>
            <p>
              Have a business idea or website project?
              Let's make it happen.
            </p>
          </div>

          <Link href="#contact" className={styles.bottomButton}>
            Let's Talk
            <ArrowUpRight size={18} />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
