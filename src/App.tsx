import { Hero, Navbar } from '@/sections';

export default function App() {
  return (
    <div className="relative min-h-svh bg-bg-void text-text-primary">
      <Navbar />

      <main>
        <Hero />
      </main>
    </div>
  );
}
