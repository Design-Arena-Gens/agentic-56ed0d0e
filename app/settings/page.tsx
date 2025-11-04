import { BottomNav } from '../../components/BottomNav';

export default function SettingsPage() {
  return (
    <main className="container">
      <header className="header">
        <h1>Settings</h1>
        <p>Update preferences for your app.</p>
      </header>

      <section className="card">
        <p>Dark mode and other toggles can go here.</p>
      </section>

      <BottomNav />
    </main>
  );
}
