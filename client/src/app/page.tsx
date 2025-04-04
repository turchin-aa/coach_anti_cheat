"use client";

import './globals.css';

import { useState } from 'react';

import styles from './page.module.css';

export default function Home() {
  const [apiKey, setApiKey] = useState('');
  const [leftInput, setLeftInput] = useState('');
  const [rightInput, setRightInput] = useState('');

  const handleApiSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('API Key saved:', apiKey);
  };

  const handleLeftSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Left search (tournament):', leftInput);
    setLeftInput('');
  };

  const handleRightSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Right search (studio):', rightInput);
    setRightInput('');
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Coach Lichess</h1>

        <form onSubmit={handleApiSubmit} className={styles.apiForm}>
          <input
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="Ваш Lichess API ключ"
            className={styles.input}
          />
          <button
            type="submit"
            className={`${styles.button} ${styles.buttonPrimary}`}
          >
            Зберегти
          </button>
        </form>
      </div>

      {/* форми пошуку */}
      <div className={styles.formsContainer}>

        {/* ліва форма */}
        <form onSubmit={handleLeftSearch} className={styles.searchForm}>
          <div className={styles.searchGroup}>
            <input
              type="text"
              value={leftInput}
              onChange={(e) => setLeftInput(e.target.value)}
              placeholder="Покликання на турнір"
              className={styles.input}
            />
            <button
              type="submit"
              className={`${styles.button} ${styles.buttonGreen}`}
            >
              Шукати
            </button>
          </div>
        </form>

        {/* права форма */}
        <form onSubmit={handleRightSearch} className={styles.searchForm}>
          <div className={styles.searchGroup}>
            <input
              type="text"
              value={rightInput}
              onChange={(e) => setRightInput(e.target.value)}
              placeholder="Покликання на студію"
              className={styles.input}
            />
            <button
              type="submit"
              className={`${styles.button} ${styles.buttonGreen}`}
            >
              Шукати
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
