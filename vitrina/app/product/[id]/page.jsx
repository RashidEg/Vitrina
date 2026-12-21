import Link from 'next/link';
import { products } from '../../../data/products';

export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = products.find((item) => item.id === id);

  if (!product) {
    return (
      <div style={{ padding: '20px' }}>
        <h1>Товар не найден</h1>
        <Link href="/">← Вернуться на витрину</Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <Link href="/">← Назад к товарам</Link>

      <div style={{ marginTop: '20px' }}>
        <img
          src={product.image}
          alt={product.name}
          style={{ maxWidth: '400px', width: '100%', borderRadius: '8px' }}
        />
        <h1 style={{ marginTop: '15px' }}>{product.name}</h1>
        <p style={{ fontSize: '20px', fontWeight: 'bold', margin: '10px 0', color: '#2c7a7b' }}>
          Цена: {product.price} ₽
        </p>
        <p style={{ lineHeight: '1.6' }}>{product.description}</p>
      </div>
    </div>
  );
}
