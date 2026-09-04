import styles from "./Benefits.module.css";
import { benefits } from "../../../utils/data";

function Benefits() {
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
              <p className={`${styles.text} ${styles.textDesktop}`}>
                {benefit.caption.desktop}
              </p>
              <p className={`${styles.text} ${styles.textMobile}`}>
                {benefit.caption.mobile}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Benefits;
