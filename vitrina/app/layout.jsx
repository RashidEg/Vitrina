import './globals.css';

export const metadata = {
  title: 'Витрина товаров',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
