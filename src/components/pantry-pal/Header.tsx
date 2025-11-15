import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { UtensilsCrossed } from 'lucide-react';

export default function Header() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'pantry-hero');

  return (
    <header className="w-full">
      <div className="relative h-48 md:h-64 w-full">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-primary-foreground drop-shadow-md">
            <div className="flex items-center justify-center gap-4">
               <UtensilsCrossed className="h-12 w-12 text-primary-foreground/90 -rotate-12" />
                <h1 className="text-5xl md:text-7xl font-bold font-headline tracking-tight">
                  Pantry Pal
                </h1>
            </div>
            <p className="mt-2 text-lg md:text-xl text-primary-foreground/80">
              Your smart pantry assistant
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
