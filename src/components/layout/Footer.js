import styles from './Footer.module.css'
import Image from 'next/image'

const QUICK_LINKS = [
  'Home',
  'New Vehicles',
  'Used Vehicles',
  'Service',
  'Parts',
  'Financial Services',
  'Contact Us',
  'Sitemap',
]

export default function Footer() {
  return (
    <footer className={styles.footer}>
      {/* MAP SECTION */}
      <div className={styles.mapSection}>
        <div className={styles.overlay} />

        <div className={styles.infoRow}>
          <div className={styles.infoItem}>
            <h4>Address</h4>
            <p>4340 Hwy 7 E, Markham, ON L3R 1L9</p>
          </div>

          <div className={styles.divider} />

          <div className={styles.infoItem}>
            <h4>Phone</h4>
            <p>(905) 752-0881</p>
          </div>

          <div className={styles.divider} />

          <div className={styles.infoItem}>
            <h4>Email</h4>
            <p>william@markhaminfiniti.com</p>
          </div>

          <div className={styles.divider} />

          <div className={styles.infoItem}>
            <h4>Follow us on</h4>

            <div className={styles.socials}>
              <a href="#">
                <Image src="/images/fb.png" alt="" width={18} height={18} />
              </a>

              <a href="#">
                <Image src="/images/tw.png" alt="" width={18} height={18} />
              </a>

              <a href="#">
                <Image src="/images/yt.png" alt="" width={18} height={18} />
              </a>
            </div>
          </div>
        </div>

        {/* CTA BUTTONS */}
        <div className={styles.ctaRow}>
          <a href="#" className={styles.ctaBtn}>
            <Image
              src="/images/cta_01.png"
              alt=""
              width={30}
              height={30}
            />

            <span>Dealership Hours</span>
          </a>

          <a
            href="#"
            className={`${styles.ctaBtn} ${styles.ctaBtn}`}
          >
            <div className={styles.topArrow} />

            <Image
              src="/images/call.png"
              alt=""
              width={18}
              height={18}
            />

            <span>Contact Us</span>
          </a>

          <a href="#" className={styles.ctaBtn}>
            <Image
              src="/images/location.png"
              alt=""
              width={20}
              height={20}
            />

            <span>Location</span>
          </a>
        </div>
      </div>

      {/* QUICK LINKS */}
      <div className={styles.quickBar}>
        <div className={styles.quickInner}>
          <div className={styles.quickTitle}>Quick Links</div>

          <div className={styles.links}>
            {QUICK_LINKS.map((item, index) => (
              <span key={item}>
                {index !== 0 && <span className={styles.sep}>›</span>}

                <a href="#">{item}</a>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className={styles.copyBar}>
        <div className={styles.copyInner}>
          <span>
            © Copyright 2014 Markham Infiniti. All Rights Reserved.
          </span>

          <span className={styles.powered}>
            powered by <strong className={styles.bluecolr}>e</strong>-DEALER.CA
          </span>
        </div>
      </div>
    </footer>
  )
}