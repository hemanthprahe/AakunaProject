'use client'

import { useRef } from 'react'
import Image from 'next/image'
import styles from './ModelShowroom.module.css'

const cars = [
  {
    id: 1,
    model: 'Q50',
    year: '2014',
    price: '$37,500',
    image: '/images/car_01.png',
  },
  {
    id: 2,
    model: 'QX70',
    year: '2014',
    price: '$53,350',
    image: '/images/car_02.png',
  },
  {
    id: 3,
    model: 'QX50',
    year: '2014',
    price: '$37,900',
    image: '/images/car_03.png',
  },
  {
    id: 4,
    model: 'QX60',
    year: '2014',
    price: '$43,000',
    image: '/images/car_04.png',
  },
]

export default function ModelShowroom() {
  const sliderRef = useRef(null)

  const scroll = (value) => {
    sliderRef.current?.scrollBy({
      left: value,
      behavior: 'smooth',
    })
  }

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>MODEL SHOWROOM</h2>

        <div className={styles.slider}>
          <button
            className={`${styles.arrow} ${styles.left}`}
            onClick={() => scroll(-300)}
          >
            ‹
          </button>

          <div className={styles.track} ref={sliderRef}>
            {cars.map((car, index) => (
              <a
                href="#"
                key={car.id}
                className={`${styles.card} ${
                  index % 2 === 0 ? styles.gray : ''
                }`}
              >
                <h3 className={styles.header}>
                  {car.year} {car.model}
                </h3>

                <div className={styles.imageWrap}>
                  <Image
                    src={car.image}
                    alt={car.model}
                    width={220}
                    height={120}
                    className={styles.image}
                  />
                </div>

                <div className={styles.footer}>
                  Starting at {car.price}

                  <span className={styles.corner} />
                </div>
              </a>
            ))}
          </div>

          <button
            className={`${styles.arrow} ${styles.right}`}
            onClick={() => scroll(300)}
          >
            ›
          </button>
        </div>
      </div>
    </section>
  )
}