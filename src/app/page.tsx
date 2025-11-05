import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import {
  Heart,
  Home as HomeIcon,
  Rocket,
  Search,
  Smile,
  Swords,
  Ghost,
} from 'lucide-react';
import { Logo } from '@/components/icons';
import { movies } from '@/lib/movies';
import MovieCarousel from '@/components/movie-carousel';
import MovieCard from '@/components/movie-card';

export default function Home() {
  const trendingMovies = movies.slice(0, 10);
  const allMovies = movies;

  const categories = [
    { name: 'Home', icon: HomeIcon, active: true },
    { name: 'Action', icon: Swords },
    { name: 'Comedy', icon: Smile },
    { name: 'Romance', icon: Heart },
    { name: 'Sci-Fi', icon: Rocket },
    { name: 'Horror', icon: Ghost },
  ];

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Logo />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {categories.map((category) => (
              <SidebarMenuItem key={category.name}>
                <SidebarMenuButton
                  isActive={category.active}
                  tooltip={{ children: category.name, side: 'right' }}
                >
                  <category.icon />
                  <span>{category.name}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <main className="min-h-screen">
          <header className="flex h-16 items-center justify-between border-b px-4 lg:px-6">
            <div className="relative w-full max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search for movies, actors, genres..."
                className="w-full rounded-full bg-card pl-10"
              />
            </div>
            <Avatar>
              <AvatarImage src="https://i.pravatar.cc/150?u=a042581f4e29026704d" />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
          </header>
          <div className="flex flex-col gap-8 p-4 md:p-8">
            <section>
              <MovieCarousel title="Trending Now" movies={trendingMovies} />
            </section>
            <section>
              <h2 className="mb-4 text-2xl font-bold">All Movies</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
                {allMovies.map((movie) => (
                  <MovieCard key={movie.id} movie={movie} />
                ))}
              </div>
            </section>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
