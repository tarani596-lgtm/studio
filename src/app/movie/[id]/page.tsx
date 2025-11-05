import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { movies } from '@/lib/movies';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  ArrowLeft,
  PlayCircle,
  Download,
  Star,
  Clock,
  Calendar,
} from 'lucide-react';
import MovieCarousel from '@/components/movie-carousel';

export default function MoviePage({ params }: { params: { id: string } }) {
  const movie = movies.find((m) => m.id === params.id);

  if (!movie) {
    notFound();
  }

  const placeholder = PlaceHolderImages.find((img) => img.id === movie.posterId);
  const imageUrl = placeholder?.imageUrl ?? 'https://picsum.photos/seed/placeholder/500/750';
  const imageHint = placeholder?.imageHint ?? 'movie poster';

  const recommendedMovies = movies.filter(
    (m) =>
      m.id !== movie.id && m.genres.some((g) => movie.genres.includes(g))
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto px-4 py-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          <div className="md:col-span-1">
            <div className="aspect-[2/3] relative rounded-lg overflow-hidden shadow-2xl shadow-primary/20">
              <Image
                src={imageUrl}
                alt={movie.title}
                fill
                className="object-cover"
                sizes="33vw"
                data-ai-hint={imageHint}
              />
            </div>
          </div>

          <div className="md:col-span-2 flex flex-col space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                {movie.genres.map((genre) => (
                  <Badge key={genre} variant="outline" className="border-primary text-primary">
                    {genre}
                  </Badge>
                ))}
              </div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tighter">
                {movie.title}
              </h1>
            </div>

            <div className="flex items-center space-x-6 text-muted-foreground">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-accent" />
                <span className="font-semibold text-lg">{movie.rating.toFixed(1)}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span>{movie.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <span>{movie.releaseYear}</span>
              </div>
            </div>

            <div className="aspect-video w-full bg-black rounded-lg flex items-center justify-center">
              <PlayCircle className="w-20 h-20 text-white/50" />
            </div>

            <p className="text-muted-foreground leading-relaxed">
              {movie.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 flex-1">
                <PlayCircle className="mr-2 h-6 w-6" /> Play Movie
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-accent text-accent hover:bg-accent hover:text-accent-foreground flex-1"
              >
                <Download className="mr-2 h-6 w-6" /> Download
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <MovieCarousel title="AI-Powered Recommendations" movies={recommendedMovies} />
        </div>
      </div>
    </div>
  );
}
