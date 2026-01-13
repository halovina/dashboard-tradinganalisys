'use client';

import { useState, useEffect } from 'react';
import { SearchBar, StockCard } from '@/components/Dashboard';
import styles from '@/components/Dashboard.module.css';

export default function Home() {
  const [stocks, setStocks] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStocks = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/stocks?q=${search}`);
        const data = await res.json();
        setStocks(data);
      } catch (error) {
        console.error("Failed to fetch stocks", error);
      } finally {
        setLoading(false);
      }
    };

    const debounce = setTimeout(() => {
      fetchStocks();
    }, 300);

    return () => clearTimeout(debounce);
  }, [search]);

  return (
    <div className="fade-in">
      <section className={styles.hero}>
        <h2>Market Insight</h2>
        <p>Analisis Teknikal & Fundamental Saham IDX Terpercaya</p>
      </section>

      <SearchBar value={search} onChange={setSearch} />

      {loading ? (
        <div style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>Loading markets...</div>
      ) : (
        <div className={styles.grid}>
          {stocks.map((stock: any) => (
            <StockCard key={stock.code} stock={stock} />
          ))}
          {stocks.length === 0 && (
            <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '4rem', color: 'var(--text-secondary)' }}>
              Tidak ada saham ditemukan untuk "{search}"
            </div>
          )}
        </div>
      )}
    </div>
  );
}
