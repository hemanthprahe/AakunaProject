import styles from "./NewsEvents.module.css";
import Image from "next/image";

const NEWS_ITEMS = [
  {
    id: 1,
    title: "Infiniti reveals Q30 Concept",
    excerpt:
      "Infiniti today revealed the next step in its strategy to expand into new premium " +
      "segments with the debut of the Q30 Concept at the Frankfurt Motor Show. The sleek, " +
      "seductive Q30 Concept…",
    link: "#",
  },
];

export default function NewsEvents() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* ── News Column ── */}
        <div className={styles.newsCol}>
          <div className={styles.colHeader}>
            <h2 className={styles.colTitle}>News and Events</h2>
            <div className={styles.arrows}>
              <button className={styles.arrowBtn} aria-label="Previous news">
                ←
              </button>
              <button className={styles.arrowBtn} aria-label="Next news">
                →
              </button>
            </div>
          </div>

          {/* Article card */}
          {NEWS_ITEMS.map((item) => (
            <article key={item.id} className={styles.article}>
              {/* Left purple accent bar */}
              {/* <div className={styles.accentBar} /> */}

              <div className={styles.articleBody}>
                <h3 className={styles.articleTitle}>
                  <a href={item.link}>{item.title}</a>
                </h3>

                {/* Placeholder image */}
                <div className={styles.articleImage} aria-label="Article image">
                  <Image
                    src="/images/event.png"
                    alt="Infiniti Q30 Concept reveal"
                    width={460}
                    height={257}
                    className={styles.mediaImage}
                  />
                </div>

                <p className={styles.articleExcerpt}>
                  {item.excerpt}{" "}
                  <a href={item.link} className={styles.readMore}>
                    Read more »
                  </a>
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* ── Video Column ── */}
        <div className={styles.videoCol}>
          <div className={styles.colHeader}>
            <h2 className={styles.colTitle}>Promotional Video</h2>
          </div>

          {/* Video card */}
          <div className={styles.videoCard}>
            {/* Left purple accent bar */}
            {/* <div className={styles.accentBar} /> */}

            <div className={styles.videoBody}>
              <h3 className={styles.articleTitle}>
                Infiniti Canada fan surprised with Trip of a Lifetime
              </h3>

              {/* Video thumbnail with play button */}
              <div className={styles.videoThumb}>
                <iframe
                  className={styles.videoFrame}
                  src="https://www.youtube.com/embed/tgbNymZ7vqY"
                  title="Promotional Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
