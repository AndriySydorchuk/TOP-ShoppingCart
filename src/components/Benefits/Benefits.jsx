import styles from "./Benefits.module.css";
import { benefits } from "../../utils/data";

function Benefits() {
  const deviceType = window.matchMedia("(max-width: 800px)").matches
    ? "mobile"
    : "desktop";

  return (
    <section className={styles.section}>
      <div className={styles.content}>
        {benefits.map((benefit) => {
          const Icon = benefit.icon;

          return (
            <div className={styles.card} key={benefit.title}>
              <div className={styles.iconWrapper}>
                <Icon className={styles.icon} />
              </div>
              <h3 className={styles.title}>{benefit.title}</h3>
              <p className={styles.text}>{benefit.caption[deviceType]}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Benefits;
