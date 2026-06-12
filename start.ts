import { createFileRoute } from "@tanstack/react-router";
import { Play, Star, ChevronRight, Search, Clock, Award, BookOpen, Filter, ArrowUpRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/aulas")({
  component: AulasPage,
});

const categories = ["Todos", "Gramática", "Estrutura", "Temas", "Estratégia", "ENEM"];

const courses = [
  {
    id: 1,
    title: "Módulo 1: Fundamentos da Redação",
    instructor: "Profa. Maria Silva",
    duration: "10h 30min",
    lessons: 12,
    rating: 4.8,
    progress: 100,
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&auto=format&fit=crop&q=60",
    tags: ["Básico", "Teoria"]
  },
  {
    id: 2,
    title: "Módulo 2: Estrutura Dissertativa-Argumentativa",
    instructor: "Prof. João Rocha",
    duration: "15h 45min",
    lessons: 18,
    rating: 4.9,
    progress: 45,
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&auto=format&fit=crop&q=60",
    tags: ["Intermediário", "Prática"]
  },
  {
    id: 3,
    title: "Módulo 3: Coesão e Coerência Textual",
    instructor: "Profa. Ana Oliveira",
    duration: "08h 20min",
    lessons: 10,
    rating: 4.7,
    progress: 0,
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&auto=format&fit=crop&q=60",
    tags: ["Avançado", "Gramática"]
  },
  {
    id: 4,
    title: "Módulo 4: Proposta de Intervenção",
    instructor: "Prof. Ricardo Santos",
    duration: "12h 15min",
    lessons: 15,
    rating: 5.0,
    progress: 0,
    image: "https://images.unsplash.com/photo-1517842645767-c639042777db?w=800&auto=format&fit=crop&q=60",
    tags: ["ENEM", "Estratégia"]
  },
  {
    id: 5,
    title: "Módulo 5: Temas Sociais e Contemporâneos",
    instructor: "Profa. Carla Lima",
    duration: "14h 00min",
    lessons: 16,
    rating: 4.6,
    progress: 0,
    image: "https://images.unsplash.com/photo-1513258496099-48168024aec0?w=800&auto=format&fit=crop&q=60",
    tags: ["Temas", "Atualidades"]
  },
  {
    id: 6,
    title: "Módulo 6: Linguagem e Estilo",
    instructor: "Prof. Marcos Paulo",
    duration: "06h 45min",
    lessons: 8,
    rating: 4.9,
    progress: 0,
    image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&auto=format&fit=crop&q=60",
    tags: ["Avançado", "Escrita"]
  }
];

function AulasPage() {
  return (
    <div className="flex flex-col gap-6 pt-12 max-w-7xl mx-auto px-4">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <Badge className="w-fit bg-primary/10 text-primary hover:bg-primary/20 border-none px-3 py-1 text-xs font-bold tracking-widest uppercase">
            Plataforma de Estudos
          </Badge>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">Cursos Disponíveis</h1>
          <p className="text-muted-foreground max-w-xl">
            Acesse todos os módulos e trilhas de conhecimento para dominar a redação nota 1000.
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Buscar módulos..." className="pl-9 h-11 bg-card/50 border-none shadow-sm" />
          </div>
          <Button variant="outline" size="icon" className="h-11 w-11 border-none bg-card/50 shadow-sm">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat, i) => (
          <Button 
            key={cat} 
            variant={i === 0 ? "default" : "outline"} 
            className={`rounded-full px-6 h-9 text-xs font-bold uppercase tracking-wider ${i !== 0 ? "bg-card/50 border-none shadow-sm" : ""}`}
          >
            {cat}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {courses.map((course) => (
          <Card key={course.id} className="overflow-hidden group border-none bg-card/40 backdrop-blur-sm hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300">
            <div className="relative aspect-[16/10] overflow-hidden">
              <img 
                src={course.image} 
                alt={course.title}
                className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Button className="w-full gap-2 font-bold uppercase tracking-widest text-xs h-11">
                  <Play className="h-4 w-4 fill-current" />
                  Começar agora
                </Button>
              </div>
              <div className="absolute top-4 right-4 flex flex-col gap-2">
                <div className="bg-black/50 backdrop-blur-md text-white rounded-full p-2">
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>
              <div className="absolute top-4 left-4">
                <Badge className="bg-primary text-primary-foreground font-bold tracking-widest uppercase text-[10px] border-none px-3 py-1 shadow-lg">
                  {course.tags[0]}
                </Badge>
              </div>
            </div>
            <CardContent className="p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs font-bold text-yellow-500 bg-yellow-500/10 px-2 py-1 rounded-md">
                  <Star className="h-3 w-3 fill-current" />
                  <span>{course.rating}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  <span>{course.duration}</span>
                </div>
              </div>
              
              <div className="space-y-2">
                <h3 className="text-lg font-bold leading-tight group-hover:text-primary transition-colors line-clamp-2">
                  {course.title}
                </h3>
                <p className="text-xs text-muted-foreground flex items-center gap-2">
                  por <span className="font-semibold text-foreground underline decoration-primary/30">{course.instructor}</span>
                </p>
              </div>

              <div className="flex items-center gap-4 mt-2">
                <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground">
                  <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <BookOpen className="h-4 w-4" />
                  </div>
                  <span>{course.lessons} Aulas</span>
                </div>
              </div>

              {course.progress > 0 && (
                <div className="space-y-2 mt-2">
                  <div className="flex justify-between text-[10px] uppercase font-bold tracking-wider text-muted-foreground">
                    <span>{course.progress === 100 ? "Concluído" : "Seu progresso"}</span>
                    <span>{course.progress}%</span>
                  </div>
                  <Progress value={course.progress} className={`h-1.5 ${course.progress === 100 ? "bg-green-500" : ""}`} />
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-12 p-8 rounded-3xl bg-primary/5 border border-primary/10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <h2 className="text-2xl font-bold">Dúvidas sobre os módulos?</h2>
          <p className="text-muted-foreground">Fale com nossos orientadores agora mesmo.</p>
        </div>
        <Button size="lg" className="rounded-full px-8 font-bold uppercase tracking-widest text-xs">
          Suporte ao aluno
        </Button>
      </div>
    </div>
  );
}
