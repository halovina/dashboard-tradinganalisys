import styles from './Dashboard.module.css';

export function SearchBar({ value, onChange }: { value: string, onChange: (v: string) => void }) {
    return (
        <div className={styles.searchContainer}>
            <input
                type="text"
                placeholder="Cari kode saham (misal: BBCA)..."
                className={styles.searchInput}
                value={value}
                onChange={(e) => onChange(e.target.value)}
            />
            <div className={styles.searchIcon}>🔍</div>
        </div>
    );
}

export function StockCard({ stock }: { stock: any }) {
    const isPositive = stock.change >= 0;

    return (
        <a href={`/stock/${stock.code}`} className={`${styles.card} fade-in`}>
            <div className={styles.cardHeader}>
                <span className={styles.code}>{stock.code}</span>
                <span className={styles.sector}>{stock.sector}</span>
            </div>
            <div className={styles.name}>{stock.name}</div>
            <div className={styles.cardFooter}>
                <div className={styles.price}>Rp {stock.lastPrice.toLocaleString()}</div>
                <div className={`${styles.change} ${isPositive ? styles.positive : styles.negative}`}>
                    {isPositive ? '+' : ''}{stock.change}%
                </div>
            </div>
        </a>
    );
}
