import { BottomNav } from '../../components/BottomNav';

export default function TasksPage() {
  return (
    <main className="container">
      <header className="header">
        <h1>Tasks</h1>
        <p>Track simple to-dos locally (offline friendly).</p>
      </header>

      <TaskList />
      <BottomNav />
    </main>
  );
}

function TaskList() {
  return (
    <div className="card">
      <ul className="list">
        <li>Swipe left/right with browser nav; app supports offline caching.</li>
        <li>Add your own features easily in `app/*`.</li>
      </ul>
    </div>
  );
}
