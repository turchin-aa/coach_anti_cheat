import { useState } from 'react';

import styles from '../module_styling/Form.module.css';

export default function Form() {
    const [mainInput, setMainInput] = useState('');

    const handleLeftSearch = (e: React.FormEvent) => {
      e.preventDefault();
      setMainInput('');
    };

    return (
        <div className={styles.container}>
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
    );
}
