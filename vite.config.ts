import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  BookOpen, 
  FileText, 
  MessageSquare, 
  Target, 
  ChevronRight, 
  Play, 
  TrendingUp, 
  Calendar,
  Clock
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — RedaçãoLab" },
      { name: "description", content: "Seu portal de estudos e desempenho na redação." },
    ],
  }),
  component: Dashboard,
});

const competencyData = [
  { name: 'Norma Culta', value: 155, full: 200, color: 'var(--primary)' },
  { name: 'Tema', value: 158, full: 200, color: 'var(--primary)' },
  { name: 'Argumentação', value: 148, full: 200, color: 'var(--primary)' },
  { name: 'Coesão', value: 141, full: 200, color: 'var(--primary)' },
  { name: 'Intervenção', value: 144, full: 200, color: 'var(--primary)' },
];

const weeklyTasks = [
  { day: 'SEG', date: '8', task: 'Redação focada em C5- Intervenção', type: 'essay' },
  { day: 'TER', date: '9', task: 'Redação focada em Nota Total', type: 'essay', class: 'Introdução Perfeita' },
  { day: 'QUA', date: '10', task: 'Redação focada em C4- Coesão', type: 'essay', class: 'Estrutura Dissertativo' },
  { day: 'QUI', date: '11', task: 'Redação focada em C1- Norma Culta', type: 'essay' },
  { day: 'SEX', date: '12', task: 'Redação focada em C3 - Argumentação', type: 'essay' },
  { day: 'SÁB', date: '13', task: 'Descanso / Revisão', type: 'off' },
];

const recentEssays = [
  { title: "A saúde mental na era digital: desafios e soluções", date: "09/06/2026", status: "Pendente" },
  { title: "Saúde mental e tecnologia", date: "09/06/2026", status: "Pendente" },
  { title: "Perigos do reaparecimento de doenças erradicadas no Brasil", date: "08/06/2026", status: "Pendente" },
];

function Dashboard() {
  const stats = [
    { label: "AULAS DISPONÍVEIS", value: 12, icon: BookOpen, color: "text-primary" },
    { label: "REDAÇÕES ENVIADAS", value: 20, icon: FileText, color: "text-primary" },
    { label: "CORRIGIDAS PELA IA", value: 17, icon: MessageSquare, color: "text-primary" },
    { label: "METAS CONCLUÍDAS", value: 0, icon: Target, color: "text-primary" },
  ];

  return (
    <div className="min-h-screen bg-background p-4 sm:p-6 md:p-8 space-y-8 max-w-full mx-auto pb-20 sm:pb-8">
      {/* Header */}
      <header className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Bem-vindo ao RedaçãoLab</h1>
          <p className="text-muted-foreground">Seu espaço para dominar a escrita e alcançar a nota máxima.</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <Card key={stat.label} className="bg-card hover:shadow-md transition-shadow">
              <CardContent className="p-6 flex items-center justify-between">
                <div>
                  <p className="text-3xl font-bold">{stat.value}</p>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold mt-1">{stat.label}</p>
                </div>
                <div className={`p-2 rounded-lg bg-muted/50 ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </header>

      {/* Grid for Plan and Performance */}
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Weekly Plan */}
          <Card className="overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between pb-2 bg-card">
              <CardTitle className="flex items-center gap-2 text-lg"><Calendar className="w-5 h-5 text-primary"/> Plano da Semana</CardTitle>
              <Button variant="ghost" size="sm" className="text-primary gap-1 font-bold">Ver metas <ChevronRight className="w-4 h-4"/></Button>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="flex justify-between items-end mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold">63%</span>
                  <p className="text-sm text-muted-foreground">Progresso semanal</p>
                </div>
                <p className="text-xs text-muted-foreground font-medium">5 de 8 tarefas concluídas · 5 metas ativas</p>
              </div>
              <Progress value={63} className="h-2 mb-8" />
              
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
                {weeklyTasks.map((task) => (
                  <div key={task.date} className={`p-3 rounded-lg border text-center flex flex-col gap-1 transition-colors ${task.date === '12' ? 'bg-primary/10 border-primary/30 ring-1 ring-primary/20' : 'bg-card'}`}>
                    <span className="text-[10px] font-bold text-muted-foreground uppercase">{task.day}</span>
                    <span className="text-xl font-bold">{task.date}</span>
                    <div className="h-10 flex items-center justify-center mt-2">
                      {task.type === 'essay' ? (
                        <FileText className="w-4 h-4 text-primary opacity-60" />
                      ) : (
                         <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/30" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Access */}
          <section>
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
               Acesso Rápido
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { title: "Assistir Aulas", desc: "Acesse as videoaulas gravadas", icon: Play, color: "bg-blue-500/10 text-blue-600" },
                { title: "Enviar Redação", desc: "Correção detalhada com IA", icon: FileText, color: "bg-purple-500/10 text-purple-600" },
                { title: "Chat com IA", desc: "Tire dúvidas sobre redação", icon: MessageSquare, color: "bg-green-500/10 text-green-600" },
                { title: "Minhas Metas", desc: "Acompanhe sua evolução", icon: Target, color: "bg-orange-500/10 text-orange-600" },
              ].map((item) => (
                <Card key={item.title} className="hover:border-primary/50 transition-all cursor-pointer group">
                  <CardContent className="p-6 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-xl ${item.color} group-hover:scale-110 transition-transform`}>
                        <item.icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold">{item.title}</h4>
                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground/50 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Recent Essays */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Redações Recentes</h2>
              <Button variant="ghost" size="sm" className="text-primary font-bold">Ver todas</Button>
            </div>
            <div className="space-y-3">
              {recentEssays.map((essay, i) => (
                <Card key={i} className="hover:bg-accent/5 transition-colors cursor-pointer">
                  <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4 overflow-hidden">
                       <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center shrink-0">
                          <FileText className="w-5 h-5 text-muted-foreground" />
                       </div>
                       <div className="min-w-0">
                          <h4 className="font-semibold text-sm truncate">{essay.title}</h4>
                          <div className="flex items-center gap-3 mt-1">
                             <span className="text-xs text-muted-foreground flex items-center gap-1 text-[10px]"><Clock className="w-3 h-3"/> {essay.date}</span>
                             <Badge variant="outline" className="text-[10px] h-5 bg-yellow-500/5 text-yellow-600 border-yellow-500/20">{essay.status}</Badge>
                          </div>
                       </div>
                    </div>
                    <Button variant="ghost" size="icon" className="shrink-0"><ChevronRight className="w-4 h-4"/></Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        </div>

        {/* Performance Sidebar */}
        <div className="space-y-8">
          <Card className="h-full border-primary/20 bg-card overflow-hidden">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg"><TrendingUp className="w-5 h-5 text-primary"/> Seu Desempenho</CardTitle>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="text-center py-4 relative">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-primary/10 blur-[50px] -z-10" />
                <h2 className="text-6xl font-black tracking-tighter text-primary">746</h2>
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest text-[10px]">de 1000 pontos</p>
                <Badge className="mt-4 bg-primary text-primary-foreground hover:bg-primary px-4 py-1">Bom desempenho 💪</Badge>
              </div>

              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={competencyData} layout="vertical" margin={{ left: -20, right: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="oklch(0.9 0 0 / 0.1)" />
                    <XAxis type="number" domain={[0, 200]} hide />
                    <YAxis dataKey="name" type="category" width={80} style={{ fontSize: '10px', fontWeight: '600' }} />
                    <Tooltip 
                      cursor={{fill: 'transparent'}}
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="bg-card border p-2 rounded-lg shadow-xl text-xs font-bold">
                              {payload[0].value}/200
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20}>
                      {competencyData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} fillOpacity={0.8} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="p-5 bg-card border rounded-xl shadow-sm space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center text-red-500">
                    <TrendingUp className="w-4 h-4 rotate-45" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Área de foco</p>
                    <p className="text-sm font-bold">C4 – Coesão</p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">Sua média é de <span className="font-bold text-foreground">141/200</span>. Recomendamos focar em conectivos e retomada de termos.</p>
                <Button className="w-full shadow-lg shadow-primary/20 group">
                  Praticar agora
                  <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
