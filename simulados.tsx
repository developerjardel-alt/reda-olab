import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { 
  LayoutDashboard, 
  Video, 
  FileEdit, 
  MessageSquare, 
  ShieldCheck, 
  Target, 
  Layers, 
  Library, 
  MonitorPlay 
} from "lucide-react";
import { SidebarProvider, Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarGroupContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarTrigger, SidebarInset } from "@/components/ui/sidebar";


import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Página não encontrada</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          A página que você procura não existe ou foi movida.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Voltar ao início
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Esta página não carregou
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Algo deu errado do nosso lado. Você pode tentar atualizar ou voltar ao início.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Tentar novamente
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Voltar ao início
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Projeto Redação" },
      { name: "description", content: "Plataforma dedicada ao aprimoramento da escrita e produção textual." },
      { name: "author", content: "Projeto Redação" },
      { property: "og:title", content: "Projeto Redação" },
      { property: "og:description", content: "Plataforma dedicada ao aprimoramento da escrita e produção textual." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:site", content: "@ProjetoRedacao" },
      { name: "twitter:title", content: "Projeto Redação" },
      { name: "twitter:description", content: "Plataforma dedicada ao aprimoramento da escrita e produção textual." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/e3759bd8-2428-4a1e-88d8-92541e13c8ad/id-preview-8b5ca09e--9ac16b10-91e7-4e06-8203-df1667617026.lovable.app-1781265344665.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/e3759bd8-2428-4a1e-88d8-92541e13c8ad/id-preview-8b5ca09e--9ac16b10-91e7-4e06-8203-df1667617026.lovable.app-1781265344665.png" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

const navigationItems = [
  { label: "Dashboard", to: "/", icon: LayoutDashboard },
  { label: "Aulas", to: "/aulas", icon: Video },
  { label: "Redação", to: "/redacao", icon: FileEdit },
  { label: "Chat", to: "/chat", icon: MessageSquare },
  { label: "Admin", to: "/admin", icon: ShieldCheck },
  { label: "Metas", to: "/metas", icon: Target },
  { label: "Simulados", to: "/simulados", icon: Layers },
  { label: "Flashcards", to: "/flashcards", icon: Library },
  { label: "Materiais", to: "/materiais", icon: Library },
  { label: "Lives", to: "/lives", icon: MonitorPlay },
];

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <SidebarProvider>
        <div className="flex min-h-screen w-full">
          <Sidebar collapsible="icon" className="hidden md:flex">
            <SidebarContent>
              <SidebarGroup>
                <div className="p-4 mb-4">
                  <span className="font-bold text-xl group-data-[collapsible=icon]:hidden">RedaçãoLab</span>
                  <span className="font-bold text-xl hidden group-data-[collapsible=icon]:block text-center">RL</span>
                </div>
                <SidebarGroupLabel>Menu</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {navigationItems.map((item) => (
                      <SidebarMenuItem key={item.to}>
                        <SidebarMenuButton asChild tooltip={item.label}>
                          <Link 
                            to={item.to} 
                            activeProps={{ className: "bg-primary/10 text-primary font-bold" }}
                          >
                            <item.icon className="w-5 h-5" />
                            <span>{item.label}</span>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <SidebarInset className="w-full">
            <main className="flex-1 overflow-y-auto p-4 relative w-full">
              <div className="absolute top-4 left-4 z-50 md:flex hidden">
                <SidebarTrigger />
              </div>
              <Outlet />
            </main>
            
            {/* Mobile Bottom Navigation */}
            <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-background border-t flex items-center justify-around px-2 z-50 shadow-lg">
              {navigationItems.slice(0, 5).map((item) => (
                <Link 
                  key={item.to} 
                  to={item.to}
                  className="flex flex-col items-center justify-center gap-1 flex-1 transition-colors"
                  activeProps={{ className: "text-primary" }}
                  inactiveProps={{ className: "text-muted-foreground" }}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="text-[10px] font-bold uppercase tracking-tight">{item.label}</span>
                </Link>
              ))}
            </nav>
          </SidebarInset>
        </div>
      </SidebarProvider>
    </QueryClientProvider>
  );
}
