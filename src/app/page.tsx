import Header from '@/components/pantry-pal/Header';
import PantryManager from '@/components/pantry-pal/PantryManager';

export default function Home() {
  return (
    <div className="flex flex-col items-center min-h-screen bg-background text-foreground">
      <Header />
      <main className="w-full max-w-5xl px-4 py-8 md:px-6 md:py-12">
        <PantryManager />
      </main>
    </div>
  );
}
