
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowUpRight,
  LayoutTemplate,
  Code2,
  Palette,
  Search,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

import styles from "./Services.module.css";

const services = [
  {
    number: "01",
    icon: LayoutTemplate,
    title: "UI/UX Design",
    description:
      "Creating visually stunning and user-friendly digital experiences that make your brand stand out and keep users engaged.",
    features: [
      "Website UI Design",
      "User Experience Design",
      "Wireframing & Prototyping",
      "Responsive Design",
    ],
  },
  {
    number: "02",
    icon: Code2,
    title: "Website Development",
    description:
      "Building modern, responsive and high-performing websites that help businesses establish a strong digital presence.",
    features: [
      "Business Websites",
      "Ecommerce Development",
      "Shopify & WooCommerce",
      "Website Maintenance",
    ],
  },
  {
    number: "03",
    icon: Palette,
    title: "Graphic Design",
    description:
      "Designing creative and impactful visuals that communicate your brand message and create a memorable identity.",
    features: [
      "Social Media Creatives",
      "Brand Identity Design",
      "Marketing Materials",
      "Digital Graphics",
    ],
  },
  {
    number: "04",
    icon: Search,
    title: "SEO Optimization",
    description:
      "Improving your website's search visibility through effective SEO strategies that help attract relevant organic traffic.",
    features: [
      "On-Page SEO",
      "Technical SEO",
      "Keyword Research",
      "Website Optimization",
    ],
  },
];

export default function Services() {
  return (
    <section className={styles.services} id="services">
      <div className={styles.container}>

        {/* Section Heading */}
        <motion.div
          className={styles.heading}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className={styles.label}>
            <Sparkles size={16} />
            WHAT I DO
          </div>

          <h2>
            Services I <span>Provide.</span>
          </h2>

          <p>
            Helping businesses transform their ideas into
            powerful digital experiences with creative
            design and modern technology.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className={styles.grid}>
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                key={service.number}
                className={styles.card}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
              >
                <div className={styles.cardTop}>
                  <div className={styles.iconBox}>
                    <Icon size={26} strokeWidth={1.8} />
                  </div>

                  <span className={styles.number}>
                    {service.number}
                  </span>
                </div>

                <h3>{service.title}</h3>

                <p className={styles.description}>
                  {service.description}
                </p>

                <div className={styles.divider}></div>

                <div className={styles.featureList}>
                  {service.features.map((feature) => (
                    <div
                      className={styles.feature}
                      key={feature}
                    >
                      <CheckCircle2 size={15} />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <Link
                  href={`#contact`}
                  className={styles.cardLink}
                >
                  Discuss Your Project
                  <ArrowUpRight size={17} />
                </Link>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className={styles.bottomCta}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <h3>Have a project in mind?</h3>
            <p>
              Let's discuss your ideas and create something
              amazing together.
            </p>
          </div>

          <Link href="#contact" className={styles.ctaButton}>
            Start a Project
            <ArrowUpRight size={18} />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
