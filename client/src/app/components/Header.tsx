import Image from 'next/image';

import settingsImage from '../../assets/settings.png';
import shieldImage from '../../assets/shield.png';
import styles from '../module_styling/Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <Image src={shieldImage} alt="Shield icon" width={44} height={44} />
        <span className={styles.title}>Coach Anti-cheat</span>
      </div>
      <div className={styles.right}>
        <button className={styles.settingsButton}>
          <Image src={settingsImage} alt="Settings" width={32} height={32} />
        </button>
      </div>
    </header>
  );
}
