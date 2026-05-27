'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import styles from './HeroBanner.module.css'

const slides = [
  {
    id: 1,
    image: '/images/banner.png',
    model: 'QX70',
  },
  {
    id: 2,
    image: '/images/banner.png',
    model: 'Q50',
  },
  {
    id: 3,
    image: '/images/banner.png',
    model: 'QX60',
  },
]

export default function HeroBanner() {
  const [current, setCurrent] = useState(0)

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    )
  }

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className={styles.hero}>
    <div className={styles.imageWrapper}>

      <Image
        src={slides[current].image}
        alt={slides[current].model}
        fill
        priority
        className={styles.image}
      />
    </div>

      {/* DOTS */}
      <div className={styles.dots}>
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            onClick={() => setCurrent(index)}
            className={`${styles.dot} ${
              current === index ? styles.active : ''
            }`}
          />
        ))}
      </div>

      {/* ARROWS */}
      <button
        className={`${styles.arrow} ${styles.left}`}
        onClick={prevSlide}
      >
        ‹
      </button>

      <button
        className={`${styles.arrow} ${styles.right}`}
        onClick={nextSlide}
      >
        ›
      </button>
    </section>
  )
}