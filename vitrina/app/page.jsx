import Link from 'next/link';
import { products } from '../data/products';
import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.container}>
      <h1>Витрина товаров</h1>

      <div className={styles.grid}>
        {products.map((product) => (
          <Link
            href={`/product/${product.id}`}
            key={product.id}
            className={styles.card}
          >
            <img
              src={product.image}
              alt={product.name}
              className={styles.image}
            />
            <h2 className={styles.title}>{product.name}</h2>
            <p className={styles.price}>{product.price} ₽</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
