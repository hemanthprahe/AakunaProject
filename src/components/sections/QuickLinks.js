import Image from 'next/image'
import styles from './QuickLinks.module.css'

const LINKS = [
  {
    id: 'new',
    label: ['Shop New', 'Vehicles'],
    icon: '/images/cta_01.png',
  },
  {
    id: 'used',
    label: ['Shop Used', 'Vehicles'],
    icon: '/images/cta_02.png',
  },
  {
    id: 'service',
    label: ['Service'],
    icon: '/images/CTA_03.png',
    active: true,
  },
  {
    id: 'specials',
    label: ['Specials'],
    icon: '/images/cta_04.png',
  },
]

export default function QuickLinks() {
  return (
    <section className={styles.section}>
      <div className={styles.track}>
        <div className={styles.connector} aria-hidden="true" />

        {LINKS.map((link) => (
          <a
            key={link.id}
            href="#"
            className={`${styles.item} ${link.active ? styles.itemActive : ''}`}
          >
            <div className={`${styles.circle} ${link.active ? styles.circleActive : ''}`}>
              <span className={`${styles.icon} ${link.active ? styles.iconActive : ''}`}>
                <Image src={link.icon} alt="" width={72} height={68} />
              </span>
              <span className={styles.label}>
                {link.label.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </span>
            </div>

            <span className={styles.pointer} aria-hidden="true" />
            <Image className={styles.shadow} src="/images/shadow.png" alt="" width={180} height={40} />
          </a>
        ))}
      </div>
    </section>
  )
}
