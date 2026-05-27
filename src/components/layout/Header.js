import styles from "./Header.module.css";
import Image from "next/image";

export default function Header() {
  return (
    <header className={styles.header}>
    <div className={styles.navv}>
      <div className={styles.logoWrap}>
            <Image src="/images/logo.png" alt="logo" width={150} height={170} />
          </div>
    

      {/* TOP BAR */}
      <div>
      <div className={styles.topBar}>
        <div className={styles.topInner}>
          <div className={styles.leftInfo}>
          <div className={styles.nava}>

             <Image
                  src="/images/location.png"
                  alt="Facebook"
                  width={16}
                  height={16}
                />
            <span>
             4340 Hwy 7 Ey, Markham, ON L3R 1L9 </span>
          </div>
          <div className={styles.nava}>
           <span>|</span>
             <Image
                  src="/images/call.png"
                  alt="Facebook"
                  width={12}
                  height={12}
                />
            <span>
             (905) 752-0881</span>
          </div>
          <div className={styles.nava}>
              <span>|</span>
             <Image
                  src="/images/toll-free.png"
                  alt="Facebook"
                  width={12}
                  height={12}
                />
            <span>
             Sales : (866) 798-1346</span>
          </div>
            
           
          </div>

          <div className={styles.rightArea}>
            <button className={styles.hoursBtn}>Dealership Hours</button>

            <div className={styles.socials}>
              <a href="#">
                <Image
                  src="/images/fb.png"
                  alt="Facebook"
                  width={16}
                  height={16}
                />
              </a>
              <a href="#">
                <Image
                  src="/images/tw.png"
                  alt="Twitter"
                  width={16}
                  height={16}
                />
              </a>
              <a href="#">
                <Image
                  src="/images/yt.png"
                  alt="youtube"
                  width={16}
                  height={16}
                />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* NAVBAR */}
      <div className={styles.navbar}>
        <div className={styles.navInner}>
         
          {/* NAV */}
          <nav className={styles.nav}>
            <a className={styles.active} href="#">
              Home
            </a>
            <a href="#">New Vehicles</a>
            <a href="#">Used Vehicles</a>
            <a href="#">Service</a>
            <a href="#">Parts</a>
            <a href="#">Financial Services</a>
            <a href="#">Contact Us</a>
          </nav>
          </div>
          </div>
        </div>
      </div>
    </header>
  );
}
