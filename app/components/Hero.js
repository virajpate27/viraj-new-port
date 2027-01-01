"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowDown,
  Sparkles,
  Code2,
  ShoppingBag,
} from "lucide-react";
import styles from "./Hero.module.css";
import Image from "next/image";

export default function Hero() {
  return (
    <section className={styles.hero} id="home">
      <div className={styles.container}>
        {/* Left Content */}
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className={styles.availability}>
            <span className={styles.statusDot}></span>
            Available for Freelance Projects
          </div>

          <p className={styles.intro}>HELLO, I'M</p>

          <h1 className={styles.heading}>
            Viraj
            <span>Pate.</span>
          </h1>

          <h2 className={styles.subHeading}>
            Website Designer
            <span>& Developer</span>
          </h2>

          <p className={styles.description}>
            I design and develop stunning, user-friendly and high-performing
            websites that help businesses build a powerful digital presence and
            grow online.
          </p>

          <div className={styles.buttons}>
            <Link href="#projects" className={styles.primaryBtn}>
              View My Work
              <ArrowUpRight size={18} />
            </Link>

            <Link href="#contact" className={styles.secondaryBtn}>
              Let's Talk
              <ArrowUpRight size={18} />
            </Link>
          </div>

          {/* Stats */}
          <div className={styles.stats}>
            <div className={styles.statItem}>
              <h3>
                5<span>+</span>
              </h3>
              <p>Years Experience</p>
            </div>

            <div className={styles.statDivider}></div>

            <div className={styles.statItem}>
              <h3>
                20<span>+</span>
              </h3>
              <p>Ecommerce Projects</p>
            </div>
          </div>
        </motion.div>

        {/* Right Visual */}
        <motion.div
          className={styles.visual}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className={styles.glow}></div>

          <div className={styles.imageFrame}>
            <div className={styles.profilePlaceholder}>
              <span>VP</span>
              <Image
                src="/images/profile.png"
                alt="Viraj Pate - Website Designer and Developer"
                fill
                priority
                sizes="(max-width: 768px) 80vw, 380px"
                style={{ objectFit: "cover", objectPosition: "center top" }}
              />
            </div>
          </div>

          {/* Floating Card 1 */}
          <div className={styles.floatingCard}>
            <div className={styles.cardIcon}>
              <Code2 size={21} />
            </div>
            <div>
              <h4>Web Development</h4>
              <p>Creative Digital Solutions</p>
            </div>
          </div>

          {/* Floating Card 2 */}
          <div className={styles.floatingCardTwo}>
            <ShoppingBag size={21} />
            <div>
              <h4>Ecommerce Expert</h4>
              <p>Shopify & WooCommerce</p>
            </div>
          </div>

          <div className={styles.sparkle}>
            <Sparkles size={30} />
          </div>
        </motion.div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className={styles.scrollIndicator}>
        <ArrowDown size={16} />
        <span>SCROLL TO EXPLORE</span>
      </div>
    </section>
  );
}
