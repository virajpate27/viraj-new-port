import styles from "./Testimonials.module.css";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Client Name 01",
    role: "E-commerce Business Owner",
    project: "Shopify E-commerce Website",
    review:
      "Add your genuine client feedback here. Mention their experience working with you and the results of the project.",
  },
  {
    name: "Client Name 02",
    role: "Business Owner",
    project: "WooCommerce Website",
    review:
      "Replace this sample text with an authentic review from a client who worked with you.",
  },
  {
    name: "Client Name 03",
    role: "Brand Owner",
    project: "Website Design & Development",
    review:
      "Use this space to highlight real client feedback about your design, communication and development process.",
  },
];

export default function Testimonials() {
  return (
    <section className={styles.testimonials} id="testimonials">
      <div className={styles.container}>
        <div className={styles.sectionHeading}>
          <span className={styles.tag}>TESTIMONIALS</span>
          <h2>
            What Clients <span>Say</span>
          </h2>
          <p>
            Building great websites is important. Building great client
            relationships matters just as much.
          </p>
        </div>

        <div className={styles.grid}>
          {testimonials.map((item, index) => (
            <article className={styles.card} key={item.name}>
              <div className={styles.cardTop}>
                <Quote size={30} className={styles.quoteIcon} />
                <div className={styles.stars} aria-label="Sample five-star rating">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
              </div>

              <p className={styles.review}>{item.review}</p>

              <div className={styles.cardBottom}>
                <div className={styles.avatar}>
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.role}</p>
                </div>
              </div>

              <div className={styles.project}>{item.project}</div>
              <span className={styles.demoLabel}>DEMO CONTENT – REPLACE BEFORE PUBLISHING</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}