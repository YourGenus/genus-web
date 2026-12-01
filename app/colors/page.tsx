import type { Metadata } from "next";
import styles from "./colors.module.css";

export const metadata: Metadata = {
  title: "Colors • Genus",
  description: "Explore the Genus color palette.",
};

const colors = [
  {
    hex: "#e0e0e0",
    name: "Citizen",
    description: "Simple confidence.",
  },
  {
    hex: "#FF4F00",
    name: "Athlete",
    description: "Power is in the movement.",
  },
  {
    hex: "#115174",
    name: "Metropolitan",
    description: "In a constant flow.",
  },
];

export default function ColorsPage() {
  return (
    <main className={styles.page}>
      <div className={styles.palette}>
        {colors.map((color) => (
          <section className={styles.colorSection} key={color.name}>
            <div
              className={styles.swatch}
              role="img"
              aria-label={`${color.name} color swatch, ${color.hex}`}
              style={{ backgroundColor: color.hex }}
            />
            <div className={styles.details}>
              <h2>{color.name}</h2>
              <p className={styles.description}>{color.description}</p>
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
