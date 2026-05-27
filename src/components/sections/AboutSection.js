"use client";

import Image from "next/image";
import styles from "./AboutSection.module.css";

export default function AboutSection() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* Heading */}
        <h2 className={styles.heading}>Welcome to Markham Infiniti</h2>

        {/* Body text */}
        <p className={styles.body}>
          Markham Infiniti is a family owned business in Toronto that has been servicing
          the GTA market since Infiniti was introduced. Agincourt Infiniti was one of the
          original fifteen Infiniti dealers appointed in Canada in 1990, and in October 2007
          we relocated to Unionville, Ontario under our new name “Markham Infiniti”.
        </p>

        {/* Pillars */}
        <div className={styles.pillars}>

          {/* LEFT */}
          <div className={styles.pillar}>
            <div className={styles.pillarIcon}>
              <Image src="/images/family_owned.png" alt="" width={80} height={65} />
            </div>
            <h3 className={styles.pillarTitle}>Family Owned</h3>
            <p className={styles.pillarText}>
              In our continual dedication to <br/> exceed our customers…
            </p>
          </div>

          {/* CENTER DIAMOND */}
          <div className={styles.centerDiamond}>

            {/* floating top icon */}
            <div className={styles.runnerIcon}>
              {/* <Image
                src="/images/dedicated_hover.png"
                alt=""
                width={42}
                height={45}
              /> */}
            </div>

            {/* purple diamond */}
            <div className={styles.diamondWrap}>
              <h3 className={styles.diamondTitle}>Dedicated to You</h3>

              <p className={styles.diamondText}>
                We have grown from that first sale to now selling hundreds of Infiniti’s
                per year in the greater Toronto area. Our Infiniti service business is
                one of the largest in Canada;
              </p>

              <a href="#" className={styles.readMore}>
                Read more ➜
              </a>
            </div>
          </div>

          {/* RIGHT */}
          <div className={styles.pillar}>
            <div className={styles.pillarIcon}>
              <Image src="/images/professional.png" alt="" width={64} height={80} />
            </div>
            <h3 className={styles.pillarTitle}>Friendly and Professional</h3>
            <p className={styles.pillarText}>
              Our Infiniti service business is one <br/> of the largest…
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}