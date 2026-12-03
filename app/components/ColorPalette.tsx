import styles from "./ColorPalette.module.css";

const colors = [
  {
    hex: "#e0e0e0",
    name: "Citizen",
    description: "Simple confidence.",
  },
  {
    hex: "#ff6810",
    name: "Athlete",
    description: "Power is in the movement.",
  },
  {
    hex: "#0f233c",
    name: "Metropolitan",
    description: "In a constant flow.",
  },
];

export default function ColorPalette() {
  return (
    <div className={styles.palette}>
      {colors.map((color) => (
        <article className={styles.colorSection} key={color.name}>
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
        </article>
      ))}
    </div>
  );
}
