import Link from 'next/link';
import { BottomNav } from '../components/BottomNav';

export default function HomePage() {
  return (
    <main className="container">
      <header className="header">
        <h1>Welcome</h1>
        <p>Mobile-first starter ready to install on your phone.</p>
      </header>

      <section className="card">
        <h2>Quick Actions</h2>
        <div className="grid">
          <Link href="/tasks" className="button">Tasks</Link>
          <Link href="/settings" className="button">Settings</Link>
        </div>
      </section>

      <section className="card">
        <h2>Install</h2>
        <p>
          Open this site on your phone and use the browser menu to
          "Add to Home Screen" to install like a native app.
        </p>
      </section>

      <BottomNav />
    </main>
  );
}
