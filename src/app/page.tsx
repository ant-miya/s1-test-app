// src/app/page.tsx
import Link from 'next/link';

export default function Home() {
  return (
    <main style={{ padding: '2rem' }}>
      <h1>Amplify RUM Test</h1>
      <Link href="/my-licenses" style={{ color: 'blue' }}>
        Go to My Licenses Page
      </Link>
    </main>
  );
}
