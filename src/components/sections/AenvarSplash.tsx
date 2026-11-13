import type { CSSProperties } from "react";
import AenvarMark from "@/src/components/common/AenvarMark";
import { company } from "@/src/content/company";
import styles from "./AenvarSplash.module.css";

export default function AenvarSplash() {
  const wordmark = `${company.name.toUpperCase()}.`;

  return (
    <div className={styles.splash} aria-hidden="true">
      <div className={`${styles.panel} ${styles.panelTop}`} />
      <div className={`${styles.panel} ${styles.panelBottom}`} />
      <div className={styles.seam} />

      <div className={styles.identity}>
        <div className={styles.emblem}>
          <div className={styles.ring} />
          <AenvarMark className={styles.mark} fillClassName={styles.fill} traceClassName={styles.trace} />
        </div>
        <div className={styles.wordmark}>
          {[...wordmark].map((letter, index) => (
            <span key={index} style={{ "--letter-index": index } as CSSProperties}>{letter}</span>
          ))}
        </div>
        <p className={styles.tagline}>Software sob medida</p>
      </div>
    </div>
  );
}
