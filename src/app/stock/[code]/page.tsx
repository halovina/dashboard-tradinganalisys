'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import styles from './Details.module.css';

export default function StockDetail() {
    const { code } = useParams();
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDetail = async () => {
            try {
                const res = await fetch(`/api/stocks/${code}`);
                const result = await res.json();
                setData(result);
            } catch (error) {
                console.error("Error fetching detail", error);
            } finally {
                setLoading(false);
            }
        };
        fetchDetail();
    }, [code]);

    if (loading) return <div style={{ textAlign: 'center', padding: '10rem' }}>Analysing {code}...</div>;
    if (!data || data.error) return (
        <div style={{ textAlign: 'center', padding: '10rem' }}>
            <h1>404 - Stock Not Found</h1>
            <p>Data untuk {code} belum tersedia di mock database.</p>
            <Link href="/" className={styles.backBtn} style={{ marginTop: '2rem' }}>Kembali ke Dashboard</Link>
        </div>
    );

    const { fundamental, technical } = data;

    const getSignalClass = (signal: string) => {
        if (signal.includes('BUY')) return styles.signalBuy;
        if (signal.includes('SELL')) return styles.signalSell;
        return styles.signalHold;
    };

    return (
        <div className="fade-in">
            <Link href="/" className={styles.backBtn}>← Kembali</Link>

            <header className={styles.header}>
                <div className={styles.titleSection}>
                    <h1>{code}</h1>
                    <p>Potensi Pergerakan & Analisis Ringkas</p>
                </div>
                <div className={`${styles.signal} ${getSignalClass(technical.signal)}`}>
                    {technical.signal}
                </div>
            </header>

            <section>
                <h2 className={styles.sectionTitle}>Fundamental Analysis</h2>
                <div className={styles.grid}>
                    <div className={styles.metricCard}>
                        <span className={styles.metricLabel}>P/E Ratio</span>
                        <span className={styles.metricValue}>{fundamental.peRatio}x</span>
                    </div>
                    <div className={styles.metricCard}>
                        <span className={styles.metricLabel}>PBV Ratio</span>
                        <span className={styles.metricValue}>{fundamental.pbvRatio}x</span>
                    </div>
                    <div className={styles.metricCard}>
                        <span className={styles.metricLabel}>ROE</span>
                        <span className={styles.metricValue}>{fundamental.roe}%</span>
                    </div>
                    <div className={styles.metricCard}>
                        <span className={styles.metricLabel}>Div. Yield</span>
                        <span className={styles.metricValue}>{fundamental.dividendYield}%</span>
                    </div>
                </div>
            </section>

            <section>
                <h2 className={styles.sectionTitle}>Technical Indicators</h2>
                <div className={styles.technicalInfo}>
                    <div className={styles.indicatorRow}>
                        <span>RSI (14)</span>
                        <span style={{ fontWeight: 700, color: technical.rsi < 30 ? 'var(--accent-green)' : technical.rsi > 70 ? 'var(--accent-red)' : 'inherit' }}>
                            {technical.rsi}
                        </span>
                    </div>
                    <div className={styles.indicatorRow}>
                        <span>MACD</span>
                        <span>{technical.macd}</span>
                    </div>
                    <div className={styles.indicatorRow}>
                        <span>Moving Average 50</span>
                        <span>Rp {technical.ma50.toLocaleString()}</span>
                    </div>
                    <div className={styles.indicatorRow}>
                        <span>Moving Average 200</span>
                        <span>Rp {technical.ma200.toLocaleString()}</span>
                    </div>
                    <div className={styles.indicatorRow}>
                        <span>Pivot Point</span>
                        <span>Rp {technical.pivotPoint.toLocaleString()}</span>
                    </div>
                </div>
            </section>
        </div>
    );
}
