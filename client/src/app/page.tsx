"use client";

import './index.css';

import { useState } from 'react';

import Header from './components/Header';
import styles from './module_styling/page.module.css';

export default function Home() {
  const [mainInput, setMainInput] = useState('');

  const handleLeftSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Search (tournament):', mainInput);
    setMainInput('');
  };

  return (
    <>
      <Header />
      <div className={styles.container}>

          {/* форма */}
          <form onSubmit={handleLeftSearch} className={styles.searchForm}>
              <label className={styles.label}>
                Вставте покликання на турнір:
              </label>
              <input
                type="text"
                value={mainInput}
                onChange={(e) => setMainInput(e.target.value)}
                placeholder="https://lichess.org/tournament"
                className={styles.input}
              />
              <button
                type="submit"
                className={`${styles.button} ${styles.buttonSubmit}`}
              >
                search
              </button>
          </form>
      </div>
    </>
  );
}
