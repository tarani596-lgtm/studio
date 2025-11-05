import Link from 'next/link';
import Image from 'next/image';
import type { Movie } from '@/lib/movies';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { Star } from 'lucide-react';
import { Badge } from './ui/badge';

type MovieCardProps = {
  movie: Movie;
};

export default function MovieCard({ movie }: MovieCardProps) {
  const placeholder = PlaceHolderImages.find((img) => img.id === movie.posterId);
  const imageUrl = placeholder?.imageUrl ?? 'https://picsum.photos/seed/placeholder/500/750';
  const imageHint = placeholder?.imageHint ?? 'movie poster';

  return (
    <Link href={`/movie/${movie.id}`} className="group block">
      <Card className="overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-accent/20 border-0 bg-card">
        <CardContent className="p-0">
          <div className="aspect-[2/3] relative">
            <Image
              src={imageUrl}
              alt={movie.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 50vw, (max-width: 1200px) 20vw, 15vw"
              data-ai-hint={imageHint}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <Badge
              variant="default"
              className="absolute top-2 right-2 bg-accent text-accent-foreground"
            >
              <Star className="h-3 w-3 mr-1" />
              {movie.rating.toFixed(1)}
            </Badge>
          </div>
          <div className="p-3">
            <h3 className="font-semibold text-sm truncate group-hover:text-accent">
              {movie.title}
            </h3>
            <p className="text-xs text-muted-foreground">{movie.releaseYear}</p>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
