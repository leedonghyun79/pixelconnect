'use client';
import { useState } from 'react';
import { Plus } from 'lucide-react';
import { faqs } from '@/data/faq';
import styles from './FaqAccordion.module.css';

/** 답변이 높이 0 → 실제 높이로 스르륵 펼쳐지는 FAQ (grid-template-rows 0fr → 1fr) */
export default function FaqAccordion() {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggle = (index: number) =>
    setOpenItems(prev => (prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]));

  return (
    <div className={styles.list}>
      {faqs.map((faq, i) => {
        const isOpen = openItems.includes(i);
        return (
          <div key={faq.q} className={`${styles.item} ${isOpen ? styles.open : ''}`}>
            <h3>
              <button
                type="button"
                className={styles.question}
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${i}`}
                id={`faq-question-${i}`}
                onClick={() => toggle(i)}
              >
                {faq.q}
                <Plus size={20} aria-hidden="true" className={styles.icon} />
              </button>
            </h3>
            {/* 답변은 닫혀 있어도 DOM에 남겨 검색엔진이 읽을 수 있게 함 */}
            <div id={`faq-answer-${i}`} role="region" aria-labelledby={`faq-question-${i}`} className={styles.answer}>
              <div className={styles.answerInner}>
                <p>{faq.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
