import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  Users,
  Dumbbell,
  MessageSquare,
  FileText,
  Video,
  BookOpen,
  UserCircle2,
  Upload,
  Search,
  Bell,
  Link as LinkIcon,
  Trophy,
  ClipboardList,
  Home,
  ShieldCheck,
  LogIn,
  UserPlus,
  Settings,
  CheckCircle2,
  Clock3,
  Target,
  ChevronRight,
  Menu,
  Medal,
  BarChart3,
  Mail,
  Lock,
  Eye,
  Circle,
  UserCog,
  Sparkles,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const athletesSeed = [
  {
    id: 1,
    name: "Victória",
    level: "Competição",
    category: "Sub-14 / Open",
    nextMatch: "30/04/2026",
    coach: "Xico Vidal",
    files: ["avaliação_física.pdf", "saque_técnica.jpg"],
    schedule: [
      { day: "Segunda", activity: "Treino técnico de saque e recepção", time: "07:00" },
      { day: "Quarta", activity: "Jogo situacional e tomada de decisão", time: "18:30" },
    ],
    matchDays: ["30/04/2026", "04/05/2026"],
    lessons: [
      { title: "Aula individual de posicionamento defensivo", date: "24/04/2026" },
      { title: "Correção biomecânica do saque", date: "26/04/2026" },
    ],
    progress: "Evolução forte na leitura defensiva e no posicionamento em dupla.",
  },
  {
    id: 2,
    name: "Lucas",
    level: "Formação",
    category: "Sub-18",
    nextMatch: "02/05/2026",
    coach: "Xico Vidal",
    files: ["laudo_médico.pdf", "movimentação_quadras.png"],
    schedule: [
      { day: "Terça", activity: "Treino físico funcional para areia", time: "06:30" },
      { day: "Sexta", activity: "Leitura de jogo e transição ofensiva", time: "17:00" },
    ],
    matchDays: ["02/05/2026", "08/05/2026"],
    lessons: [{ title: "Aula de split step e cobertura", date: "25/04/2026" }],
    progress: "Bom avanço de movimentação, com necessidade de refino no saque sob pressão.",
  },
  {
    id: 3,
    name: "Helena",
    level: "Alto rendimento",
    category: "Open Feminina",
    nextMatch: "06/05/2026",
    coach: "Xico Vidal",
    files: ["mapa_tático.pdf", "backhand_foto.jpg"],
    schedule: [
      { day: "Segunda", activity: "Treino de potência e deslocamento", time: "16:00" },
      { day: "Quinta", activity: "Simulação de partida", time: "19:00" },
    ],
    matchDays: ["06/05/2026", "12/05/2026"],
    lessons: [{ title: "Aula de leitura de bloqueio adversário", date: "27/04/2026" }],
    progress: "Perfil competitivo consistente, com desempenho alto em transição ofensiva.",
  },
];

const forumSeed = [
  {
    id: 1,
    author: "Victória",
    topic: "Como melhorar a leitura de lob em dias de vento?",
    body: "Alguém tem dica prática para ajustar o posicionamento na defesa do lob quando o vento muda muito?",
    replies: 8,
    tag: "Tática",
  },
  {
    id: 2,
    author: "Lucas",
    topic: "Rotina ideal antes do torneio",
    body: "Quais hábitos vocês seguem na noite anterior ao jogo para manter foco e recuperar bem?",
    replies: 5,
    tag: "Pré-jogo",
  },
  {
    id: 3,
    author: "Treinador Xico",
    topic: "Vídeo obrigatório da semana",
    body: "Assistam ao estudo sobre variação de saque e comentem no fórum as 3 principais percepções táticas.",
    replies: 14,
    tag: "Estudo",
  },
];

const studySeed = [
  {
    type: "Livro",
    title: "Mentalidade Competitiva no Esporte",
    note: "Leitura indicada para controle emocional em jogos decisivos.",
    status: "Pendente",
  },
  {
    type: "Vídeo",
    title: "Análise tática de beach tennis",
    note: "Link externo para estudo de padrões de movimentação.",
    status: "Em andamento",
  },
  {
    type: "Instagram",
    title: "Reel sobre biomecânica do saque",
    note: "Material rápido para revisão antes do treino.",
    status: "Concluído",
  },
];

const notificationsSeed = [
  "Treino individual confirmado para sexta às 17:00.",
  "Novo material de estudo adicionado ao seu perfil.",
  "Dois atletas informaram datas de jogos para a próxima semana.",
  "Fórum com nova discussão sobre leitura tática de partida.",
];

const loginHeroImage = "data:image/jpeg;base64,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[...truncated for brevity in document if needed...]";

function KPI({ label, value, helper }) {
  return (
    <Card className="rounded-3xl border-0 shadow-sm">
      <CardContent className="p-5">
        <div className="text-sm text-slate-500">{label}</div>
        <div className="mt-1 text-2xl font-bold tracking-tight">{value}</div>
        <div className="mt-1 text-xs text-slate-500">{helper}</div>
      </CardContent>
    </Card>
  );
}

function SidebarItem({ icon: Icon, label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm transition ${
        active ? "bg-slate-900 text-white shadow-sm" : "text-slate-700 hover:bg-slate-100"
      }`}
    >
      <Icon className="h-4 w-4" />
      <span>{label}</span>
    </button>
  );
}

function SectionBlock({ title, description, children, action }) {
  return (
    <Card className="rounded-3xl border-0 shadow-sm">
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </div>
        {action}
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

export default function App() {
  const [authMode, setAuthMode] = useState("login");
  const [entered, setEntered] = useState(false);
  const [profileType, setProfileType] = useState("treinador");
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [selectedAthlete, setSelectedAthlete] = useState(athletesSeed[0]);
  const [forumSearch, setForumSearch] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);

  const filteredForum = useMemo(() => {
    return forumSeed.filter(
      (post) =>
        post.topic.toLowerCase().includes(forumSearch.toLowerCase()) ||
        post.body.toLowerCase().includes(forumSearch.toLowerCase()) ||
        post.tag.toLowerCase().includes(forumSearch.toLowerCase())
    );
  }, [forumSearch]);

  if (!entered) {
    return (
      <div className="relative min-h-screen overflow-hidden bg-[#f3f5f7] p-4 md:p-8">
        <div className="pointer-events-none absolute -left-20 bottom-10 h-72 w-72 rounded-full border-2 border-cyan-400/40" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-cyan-300/30 blur-3xl" />

        <div className="mx-auto grid min-h-[calc(100vh-2rem)] max-w-7xl overflow-hidden rounded-[2rem] bg-white shadow-2xl lg:grid-cols-[1.7fr_1fr]">
          <div className="relative hidden p-4 md:p-5 lg:block">
            <div className="relative h-full overflow-hidden rounded-[1.75rem] shadow-xl">
              <img
                src={loginHeroImage}
                alt="Atleta de beach tennis em destaque"
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-8 text-white md:p-10">
                <div className="max-w-md">
                  <h1 className="text-4xl font-bold leading-tight md:text-5xl">
                    Organize.
                    <br />
                    Treine.
                    <br />
                    <span className="text-cyan-300">Evolua.</span>
                  </h1>
                  <p className="mt-5 text-lg text-white/90">
                    Acesse sua rotina esportiva com organização, treinos e conteúdos.
                  </p>

                  <div className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-sm">
                    <div className="rounded-xl border border-cyan-300/50 bg-cyan-300/10 p-2">
                      <Sparkles className="h-4 w-4 text-cyan-200" />
                    </div>
                    <div className="text-sm text-white/95">
                      Feito para quem vive o beach tennis.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center bg-white p-5 md:p-8 lg:p-10">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="w-full max-w-md"
            >
              <div className="mb-8 flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-cyan-400/20 bg-cyan-50 text-cyan-500">
                  <Trophy className="h-8 w-8" />
                </div>
                <div>
                  <div className="text-4xl font-bold tracking-tight text-slate-900">
                    <span className="text-cyan-500">BT</span> Manager Pro
                  </div>
                  <p className="mt-1 text-base text-slate-500">
                    Gestão de atletas e treinadores de <span className="text-cyan-500">beach tennis</span>
                  </p>
                </div>
              </div>

              <Card className="rounded-[2rem] border border-slate-200/80 shadow-sm">
                <CardContent className="space-y-6 p-6 md:p-8">
                  <div className="grid grid-cols-2 gap-2 rounded-2xl border border-slate-200 p-1">
                    <button
                      onClick={() => setAuthMode("login")}
                      className={`rounded-2xl px-4 py-3 text-sm font-medium transition ${
                        authMode === "login"
                          ? "border border-cyan-300 bg-cyan-50 text-cyan-600"
                          : "text-slate-700"
                      }`}
                    >
                      <span className="inline-flex items-center gap-2">
                        <LogIn className="h-4 w-4" /> Entrar
                      </span>
                    </button>
                    <button
                      onClick={() => setAuthMode("register")}
                      className={`rounded-2xl px-4 py-3 text-sm font-medium transition ${
                        authMode === "register"
                          ? "border border-cyan-300 bg-cyan-50 text-cyan-600"
                          : "text-slate-700"
                      }`}
                    >
                      <span className="inline-flex items-center gap-2">
                        <UserPlus className="h-4 w-4" /> Cadastro
                      </span>
                    </button>
                  </div>

                  <div>
                    <div className="mb-3 text-sm font-medium text-slate-600">Acesse como</div>
                    <div className="grid grid-cols-2 gap-2 rounded-2xl border border-slate-200 p-1">
                      <button
                        onClick={() => setProfileType("atleta")}
                        className={`rounded-2xl px-4 py-3 text-sm font-medium transition ${
                          profileType === "atleta"
                            ? "border border-cyan-300 bg-cyan-50 text-cyan-600"
                            : "text-slate-700"
                        }`}
                      >
                        <span className="inline-flex items-center gap-2">
                          <UserPlus className="h-4 w-4" /> Atleta
                        </span>
                      </button>
                      <button
                        onClick={() => setProfileType("treinador")}
                        className={`rounded-2xl px-4 py-3 text-sm font-medium transition ${
                          profileType === "treinador"
                            ? "border border-cyan-300 bg-cyan-50 text-cyan-600"
                            : "text-slate-700"
                        }`}
                      >
                        <span className="inline-flex items-center gap-2">
                          <UserCog className="h-4 w-4" /> Treinador / Técnico
                        </span>
                      </button>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {authMode === "register" && (
                      <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">Nome completo</label>
                        <Input className="h-12 rounded-xl border-slate-200" placeholder="Digite seu nome" />
                      </div>
                    )}

                    <div>
                      <label className="mb-2 block text-sm font-medium text-slate-700">E-mail</label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <Input className="h-12 rounded-xl border-slate-200 pl-11" placeholder="seu@email.com" />
                      </div>
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium text-slate-700">Senha</label>
                      <div className="relative">
                        <Lock className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <Input className="h-12 rounded-xl border-slate-200 pl-11 pr-11" placeholder="Digite sua senha" type="password" />
                        <Eye className="absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      </div>
                    </div>

                    {authMode === "register" && (
                      <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">Telefone</label>
                        <Input className="h-12 rounded-xl border-slate-200" placeholder="(27) 99999-9999" />
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-3 text-sm">
                    <label className="inline-flex items-center gap-3 text-slate-500">
                      <span className="flex h-5 w-5 items-center justify-center rounded-md border border-slate-300 bg-white">
                        <Circle className="h-2.5 w-2.5 fill-slate-300 text-slate-300" />
                      </span>
                      Lembrar de mim
                    </label>
                    <button className="font-medium text-cyan-500">Esqueci minha senha</button>
                  </div>

                  <Button
                    onClick={() => setEntered(true)}
                    className="h-13 w-full rounded-2xl bg-gradient-to-r from-cyan-600 to-cyan-400 py-6 text-base text-white hover:from-cyan-700 hover:to-cyan-500"
                  >
                    <LogIn className="mr-2 h-4 w-4" />
                    {authMode === "login" ? "Entrar no app" : "Criar conta e acessar"}
                  </Button>

                  <div className="flex items-center gap-4 text-sm text-slate-400">
                    <div className="h-px flex-1 bg-slate-200" />
                    <span>ou continue com</span>
                    <div className="h-px flex-1 bg-slate-200" />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <button className="rounded-2xl border border-slate-200 px-4 py-3 font-medium text-slate-700 transition hover:bg-slate-50">
                      Google
                    </button>
                    <button className="rounded-2xl border border-slate-200 px-4 py-3 font-medium text-slate-700 transition hover:bg-slate-50">
                      Apple
                    </button>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <ShieldCheck className="h-4 w-4 text-emerald-500" />
                    Seus dados estão protegidos com segurança.
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    );
  }

  const sidebarItems = [
    { key: "dashboard", label: "Dashboard", icon: Home },
    { key: "athletes", label: profileType === "treinador" ? "Atletas" : "Meu perfil", icon: UserCircle2 },
    { key: "schedule", label: "Agenda", icon: Calendar },
    { key: "studies", label: "Estudos", icon: BookOpen },
    { key: "files", label: "Arquivos", icon: FileText },
    { key: "forum", label: "Fórum", icon: MessageSquare },
    { key: "reports", label: "Evolução", icon: BarChart3 },
    { key: "settings", label: "Configurações", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-slate-100 p-3 md:p-5">
      <div className="mx-auto flex min-h-[calc(100vh-1.5rem)] max-w-7xl overflow-hidden rounded-[2rem] bg-white shadow-2xl">
        <aside className="hidden w-80 border-r bg-slate-50 p-5 lg:block">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-2xl bg-slate-900 p-3 text-white">
              <Trophy className="h-5 w-5" />
            </div>
            <div>
              <div className="text-lg font-bold tracking-tight">BT Manager Pro</div>
              <div className="text-xs text-slate-500">Gestão de beach tennis</div>
            </div>
          </div>

          <Card className="mb-5 rounded-3xl border-0 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Avatar className="h-12 w-12">
                  <AvatarFallback>{profileType === "treinador" ? "TR" : "AT"}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-semibold">{profileType === "treinador" ? "Xico Vidal" : selectedAthlete.name}</div>
                  <div className="text-xs text-slate-500">{profileType === "treinador" ? "Treinador/Técnico" : "Atleta"}</div>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-1">
                <button
                  onClick={() => setProfileType("treinador")}
                  className={`rounded-2xl px-3 py-2 text-xs ${profileType === "treinador" ? "bg-white shadow-sm font-medium" : "text-slate-600"}`}
                >
                  Treinador
                </button>
                <button
                  onClick={() => setProfileType("atleta")}
                  className={`rounded-2xl px-3 py-2 text-xs ${profileType === "atleta" ? "bg-white shadow-sm font-medium" : "text-slate-600"}`}
                >
                  Atleta
                </button>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-2">
            {sidebarItems.map((item) => (
              <SidebarItem
                key={item.key}
                icon={item.icon}
                label={item.label}
                active={currentPage === item.key}
                onClick={() => setCurrentPage(item.key)}
              />
            ))}
          </div>
        </aside>

        <div className="flex-1">
          <header className="border-b bg-white px-4 py-4 md:px-6">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button
                  className="rounded-2xl border p-2 lg:hidden"
                  onClick={() => setMobileMenu((v) => !v)}
                >
                  <Menu className="h-4 w-4" />
                </button>
                <div>
                  <div className="text-xl font-bold tracking-tight">
                    {currentPage === "dashboard" && "Dashboard geral"}
                    {currentPage === "athletes" && (profileType === "treinador" ? "Gestão de atletas" : "Meu perfil esportivo")}
                    {currentPage === "schedule" && "Agenda de treinos"}
                    {currentPage === "studies" && "Central de estudos"}
                    {currentPage === "files" && "Arquivos e documentos"}
                    {currentPage === "forum" && "Fórum da equipe"}
                    {currentPage === "reports" && "Evolução e desempenho"}
                    {currentPage === "settings" && "Configurações do app"}
                  </div>
                  <div className="text-sm text-slate-500">Versão conceitual com experiência de produto mais profissional.</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="secondary" className="rounded-2xl">Notificações</Button>
                <Button className="rounded-2xl" onClick={() => setEntered(false)}>Sair</Button>
              </div>
            </div>

            {mobileMenu && (
              <div className="mt-4 grid gap-2 lg:hidden">
                {sidebarItems.map((item) => (
                  <SidebarItem
                    key={item.key}
                    icon={item.icon}
                    label={item.label}
                    active={currentPage === item.key}
                    onClick={() => {
                      setCurrentPage(item.key);
                      setMobileMenu(false);
                    }}
                  />
                ))}
              </div>
            )}
          </header>

          <main className="space-y-6 p-4 md:p-6">
            {currentPage === "dashboard" && (
              <>
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                  <KPI label={profileType === "treinador" ? "Atletas ativos" : "Treinos da semana"} value={profileType === "treinador" ? "36" : "4"} helper={profileType === "treinador" ? "Perfis em acompanhamento" : "Sessões já lançadas"} />
                  <KPI label="Jogos próximos" value="6" helper="Partidas registradas no calendário" />
                  <KPI label="Materiais indicados" value="42" helper="Vídeos, livros e links externos" />
                  <KPI label="Interações no fórum" value="127" helper="Perguntas, respostas e estudos" />
                </div>

                <div className="grid gap-6 xl:grid-cols-3">
                  <SectionBlock
                    title="Visão geral da plataforma"
                    description="Resumo dos principais fluxos da rotina esportiva."
                    action={<Badge className="rounded-full">Beach Tennis</Badge>}
                  >
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="rounded-2xl border p-4">
                        <div className="mb-2 flex items-center gap-2 font-medium"><ClipboardList className="h-4 w-4" /> Aulas individuais</div>
                        <p className="text-sm text-slate-600">O treinador define sessões específicas para cada atleta com objetivo técnico, físico e tático.</p>
                      </div>
                      <div className="rounded-2xl border p-4">
                        <div className="mb-2 flex items-center gap-2 font-medium"><LinkIcon className="h-4 w-4" /> Conteúdo externo</div>
                        <p className="text-sm text-slate-600">YouTube, Instagram e materiais complementares podem ser anexados como trilha de estudo.</p>
                      </div>
                      <div className="rounded-2xl border p-4">
                        <div className="mb-2 flex items-center gap-2 font-medium"><Upload className="h-4 w-4" /> Arquivos por perfil</div>
                        <p className="text-sm text-slate-600">Cada atleta pode subir PDFs, imagens, avaliações físicas e documentos importantes.</p>
                      </div>
                      <div className="rounded-2xl border p-4">
                        <div className="mb-2 flex items-center gap-2 font-medium"><Users className="h-4 w-4" /> Comunidade</div>
                        <p className="text-sm text-slate-600">O fórum permite interação entre atletas, dúvidas táticas e discussões sobre performance.</p>
                      </div>
                    </div>
                  </SectionBlock>

                  <SectionBlock title="Próximas ações" description="Tarefas rápidas e alertas do sistema.">
                    <div className="space-y-3">
                      {notificationsSeed.map((item, index) => (
                        <div key={index} className="flex items-start gap-3 rounded-2xl border p-3 text-sm text-slate-600">
                          <Bell className="mt-0.5 h-4 w-4" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </SectionBlock>
                </div>
              </>
            )}

            {currentPage === "athletes" && (
              <div className="grid gap-6 xl:grid-cols-3">
                {profileType === "treinador" && (
                  <SectionBlock title="Lista de atletas" description="Selecione um atleta para gerenciar seu perfil.">
                    <div className="space-y-3">
                      {athletesSeed.map((athlete) => (
                        <button
                          key={athlete.id}
                          onClick={() => setSelectedAthlete(athlete)}
                          className={`w-full rounded-2xl border p-4 text-left transition ${
                            selectedAthlete.id === athlete.id ? "border-slate-900 bg-slate-100" : "hover:bg-slate-50"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <Avatar>
                                <AvatarFallback>{athlete.name.slice(0, 2).toUpperCase()}</AvatarFallback>
                              </Avatar>
                              <div>
                                <div className="font-medium">{athlete.name}</div>
                                <div className="text-xs text-slate-500">{athlete.category}</div>
                              </div>
                            </div>
                            <ChevronRight className="h-4 w-4 text-slate-400" />
                          </div>
                        </button>
                      ))}
                    </div>
                  </SectionBlock>
                )}

                <SectionBlock
                  title={profileType === "treinador" ? "Perfil do atleta" : "Meu perfil"}
                  description="Dados esportivos, agenda, arquivos e observações técnicas."
                  action={<Badge variant="secondary">{selectedAthlete.level}</Badge>}
                >
                  <div className="space-y-5">
                    <div className="flex items-center gap-4 rounded-2xl border p-4">
                      <Avatar className="h-14 w-14">
                        <AvatarFallback>{selectedAthlete.name.slice(0, 2).toUpperCase()}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="text-xl font-semibold">{selectedAthlete.name}</div>
                        <div className="text-sm text-slate-500">Categoria: {selectedAthlete.category}</div>
                        <div className="text-sm text-slate-500">Treinador: {selectedAthlete.coach}</div>
                      </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="rounded-2xl border p-4">
                        <div className="mb-2 flex items-center gap-2 font-medium"><Calendar className="h-4 w-4" /> Dias de jogos</div>
                        <div className="space-y-2 text-sm text-slate-600">
                          {selectedAthlete.matchDays.map((day, idx) => (
                            <div key={idx} className="rounded-xl bg-slate-50 p-2">{day}</div>
                          ))}
                        </div>
                      </div>
                      <div className="rounded-2xl border p-4">
                        <div className="mb-2 flex items-center gap-2 font-medium"><FileText className="h-4 w-4" /> Arquivos</div>
                        <div className="space-y-2 text-sm text-slate-600">
                          {selectedAthlete.files.map((file, idx) => (
                            <div key={idx} className="rounded-xl bg-slate-50 p-2">{file}</div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="rounded-2xl border p-4">
                      <div className="mb-2 flex items-center gap-2 font-medium"><Target className="h-4 w-4" /> Observação técnica</div>
                      <p className="text-sm text-slate-600">{selectedAthlete.progress}</p>
                    </div>
                  </div>
                </SectionBlock>

                <SectionBlock title="Aulas individuais" description="Agenda técnica lançada pelo treinador no perfil do atleta.">
                  <div className="space-y-3">
                    {selectedAthlete.lessons.map((lesson, index) => (
                      <div key={index} className="flex items-center justify-between rounded-2xl border p-4">
                        <div>
                          <div className="font-medium">{lesson.title}</div>
                          <div className="text-sm text-slate-500">Sessão individual cadastrada</div>
                        </div>
                        <Badge>{lesson.date}</Badge>
                      </div>
                    ))}
                    {profileType === "treinador" && (
                      <div className="space-y-3 rounded-2xl border border-dashed p-4">
                        <Input placeholder="Título da aula" />
                        <Input placeholder="Data e horário" />
                        <Textarea placeholder="Objetivo e observações da sessão" />
                        <Button className="w-full rounded-2xl">Adicionar aula ao perfil</Button>
                      </div>
                    )}
                  </div>
                </SectionBlock>
              </div>
            )}

            {currentPage === "schedule" && (
              <div className="grid gap-6 xl:grid-cols-2">
                <SectionBlock title="Agenda de treinos" description="Planejamento semanal com treinos e jogos cadastrados.">
                  <div className="space-y-3">
                    {selectedAthlete.schedule.map((item, index) => (
                      <div key={index} className="rounded-2xl border p-4">
                        <div className="flex items-center justify-between gap-3">
                          <div>
                            <div className="font-medium">{item.activity}</div>
                            <div className="text-sm text-slate-500">{item.day}</div>
                          </div>
                          <Badge>{item.time}</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </SectionBlock>

                <SectionBlock title="Novo lançamento" description="Criar treino, jogo ou aula individual.">
                  <Tabs defaultValue="treino" className="w-full">
                    <TabsList className="grid w-full grid-cols-3 rounded-2xl bg-slate-100 p-1">
                      <TabsTrigger value="treino" className="rounded-2xl">Treino</TabsTrigger>
                      <TabsTrigger value="jogo" className="rounded-2xl">Jogo</TabsTrigger>
                      <TabsTrigger value="aula" className="rounded-2xl">Aula</TabsTrigger>
                    </TabsList>
                    <TabsContent value="treino" className="mt-4 space-y-3">
                      <Input placeholder="Título do treino" />
                      <Input placeholder="Data e hora" />
                      <Textarea placeholder="Objetivo técnico, físico ou tático" />
                      <Button className="w-full rounded-2xl">Salvar treino</Button>
                    </TabsContent>
                    <TabsContent value="jogo" className="mt-4 space-y-3">
                      <Input placeholder="Data do jogo" />
                      <Input placeholder="Torneio / local" />
                      <Textarea placeholder="Observações sobre a partida" />
                      <Button className="w-full rounded-2xl">Registrar jogo</Button>
                    </TabsContent>
                    <TabsContent value="aula" className="mt-4 space-y-3">
                      <Input placeholder="Título da aula individual" />
                      <Input placeholder="Atleta / horário" />
                      <Textarea placeholder="Conteúdo da aula" />
                      <Button className="w-full rounded-2xl">Salvar aula</Button>
                    </TabsContent>
                  </Tabs>
                </SectionBlock>
              </div>
            )}

            {currentPage === "studies" && (
              <div className="grid gap-6 xl:grid-cols-3">
                <SectionBlock title="Materiais recomendados" description="Trilha de estudo indicada pelo treinador." action={<Badge>Atualizado</Badge>}>
                  <div className="space-y-3">
                    {studySeed.map((item, index) => (
                      <div key={index} className="rounded-2xl border p-4">
                        <div className="mb-2 flex items-center gap-2">
                          {item.type === "Livro" ? <BookOpen className="h-4 w-4" /> : <Video className="h-4 w-4" />}
                          <div className="font-medium">{item.title}</div>
                          <Badge variant="secondary">{item.type}</Badge>
                        </div>
                        <p className="text-sm text-slate-600">{item.note}</p>
                        <div className="mt-3 text-xs text-slate-500">Status: {item.status}</div>
                      </div>
                    ))}
                  </div>
                </SectionBlock>

                <SectionBlock title="Indicar conteúdo" description="Adicionar livros, vídeos ou links externos ao perfil do atleta.">
                  <div className="space-y-3">
                    <Input placeholder="Título do conteúdo" />
                    <Input placeholder="Tipo: livro, vídeo, Instagram, YouTube" />
                    <div className="relative">
                      <LinkIcon className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                      <Input className="pl-9" placeholder="Cole o link externo" />
                    </div>
                    <Textarea placeholder="Orientações do treinador para estudo" />
                    <Button className="w-full rounded-2xl">Vincular ao atleta</Button>
                  </div>
                </SectionBlock>

                <SectionBlock title="Checklist do atleta" description="Acompanhamento do consumo dos conteúdos de estudo.">
                  <div className="space-y-3 text-sm text-slate-600">
                    <div className="flex items-start gap-3 rounded-2xl border p-4"><CheckCircle2 className="mt-0.5 h-4 w-4" /> Reel de biomecânica do saque concluído.</div>
                    <div className="flex items-start gap-3 rounded-2xl border p-4"><Clock3 className="mt-0.5 h-4 w-4" /> Vídeo de análise tática ainda em andamento.</div>
                    <div className="flex items-start gap-3 rounded-2xl border p-4"><BookOpen className="mt-0.5 h-4 w-4" /> Livro sugerido aguardando início.</div>
                  </div>
                </SectionBlock>
              </div>
            )}

            {currentPage === "files" && (
              <div className="grid gap-6 xl:grid-cols-2">
                <SectionBlock title="Biblioteca do atleta" description="Documentos, imagens e arquivos complementares do perfil.">
                  <div className="space-y-3">
                    {selectedAthlete.files.map((file, index) => (
                      <div key={index} className="flex items-center justify-between rounded-2xl border p-4">
                        <div className="flex items-center gap-3">
                          <FileText className="h-4 w-4" />
                          <span className="text-sm">{file}</span>
                        </div>
                        <Button variant="secondary" size="sm" className="rounded-xl">Visualizar</Button>
                      </div>
                    ))}
                  </div>
                </SectionBlock>

                <SectionBlock title="Upload de arquivo" description="Área para envio de imagem, PDF ou documento geral ao perfil esportivo.">
                  <div className="space-y-4">
                    <div className="rounded-3xl border border-dashed p-10 text-center">
                      <Upload className="mx-auto mb-3 h-8 w-8" />
                      <div className="font-medium">Arraste ou selecione um arquivo</div>
                      <p className="mt-2 text-sm text-slate-500">Compatível com imagens, PDFs e documentos complementares.</p>
                    </div>
                    <Input placeholder="Título / descrição do arquivo" />
                    <Button className="w-full rounded-2xl">Enviar arquivo</Button>
                  </div>
                </SectionBlock>
              </div>
            )}

            {currentPage === "forum" && (
              <div className="grid gap-6 xl:grid-cols-3">
                <SectionBlock title="Discussões da comunidade" description="Interação entre atletas e treinadores com foco em evolução e troca de experiências.">
                  <div className="mb-4 relative">
                    <Search className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                    <Input value={forumSearch} onChange={(e) => setForumSearch(e.target.value)} className="pl-9" placeholder="Buscar tema, dúvida ou tag" />
                  </div>
                  <div className="space-y-3">
                    {filteredForum.map((post) => (
                      <div key={post.id} className="rounded-2xl border p-4">
                        <div className="mb-2 flex items-center justify-between gap-3">
                          <div className="font-medium">{post.topic}</div>
                          <Badge variant="secondary">{post.tag}</Badge>
                        </div>
                        <p className="text-sm text-slate-600">{post.body}</p>
                        <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
                          <span>Por {post.author}</span>
                          <span>{post.replies} respostas</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </SectionBlock>

                <SectionBlock title="Novo tópico" description="Criar nova publicação no fórum interno.">
                  <div className="space-y-3">
                    <Input placeholder="Título da discussão" />
                    <Input placeholder="Tag: tática, treino, mental, pré-jogo..." />
                    <Textarea placeholder="Escreva sua pergunta ou contribuição" />
                    <Button className="w-full rounded-2xl">Publicar discussão</Button>
                  </div>
                </SectionBlock>

                <SectionBlock title="Tópicos em destaque" description="Assuntos com maior engajamento da equipe.">
                  <div className="space-y-3 text-sm text-slate-600">
                    <div className="rounded-2xl border p-4">Saque sob pressão em competição</div>
                    <div className="rounded-2xl border p-4">Posicionamento defensivo em dias de vento</div>
                    <div className="rounded-2xl border p-4">Rotina física ideal para areia</div>
                    <div className="rounded-2xl border p-4">Estudo de leitura de jogo em duplas</div>
                  </div>
                </SectionBlock>
              </div>
            )}

            {currentPage === "reports" && (
              <div className="grid gap-6 xl:grid-cols-3">
                <SectionBlock title="Indicadores do atleta" description="Resumo visual da evolução esportiva recente.">
                  <div className="grid gap-3">
                    <div className="rounded-2xl border p-4">
                      <div className="text-sm text-slate-500">Frequência em treinos</div>
                      <div className="text-2xl font-bold">92%</div>
                    </div>
                    <div className="rounded-2xl border p-4">
                      <div className="text-sm text-slate-500">Conteúdos estudados</div>
                      <div className="text-2xl font-bold">11/15</div>
                    </div>
                    <div className="rounded-2xl border p-4">
                      <div className="text-sm text-slate-500">Jogos cadastrados</div>
                      <div className="text-2xl font-bold">8</div>
                    </div>
                  </div>
                </SectionBlock>

                <SectionBlock title="Análise técnica" description="Observações do treinador sobre o momento esportivo.">
                  <div className="space-y-3 text-sm text-slate-600">
                    <div className="rounded-2xl border p-4">Boa resposta em movimentação lateral e cobertura de quadra.</div>
                    <div className="rounded-2xl border p-4">Evolução percebida na tomada de decisão ofensiva.</div>
                    <div className="rounded-2xl border p-4">Ponto de atenção: constância do saque em momentos de pressão.</div>
                  </div>
                </SectionBlock>

                <SectionBlock title="Metas esportivas" description="Planejamento individual de desempenho.">
                  <div className="space-y-3 text-sm text-slate-600">
                    <div className="flex items-start gap-3 rounded-2xl border p-4"><Medal className="mt-0.5 h-4 w-4" /> Melhorar aproveitamento do saque tático até o próximo torneio.</div>
                    <div className="flex items-start gap-3 rounded-2xl border p-4"><Medal className="mt-0.5 h-4 w-4" /> Aumentar regularidade de leitura de jogo em dupla.</div>
                    <div className="flex items-start gap-3 rounded-2xl border p-4"><Medal className="mt-0.5 h-4 w-4" /> Concluir trilha de estudo indicada no mês.</div>
                  </div>
                </SectionBlock>
              </div>
            )}

            {currentPage === "settings" && (
              <div className="grid gap-6 xl:grid-cols-2">
                <SectionBlock title="Conta e acesso" description="Configurações gerais do usuário.">
                  <div className="space-y-3">
                    <Input placeholder="Nome do usuário" defaultValue={profileType === "treinador" ? "Xico Vidal" : selectedAthlete.name} />
                    <Input placeholder="E-mail" defaultValue="usuario@btmanager.com" />
                    <Input placeholder="Telefone" defaultValue="(27) 99999-9999" />
                    <Button className="rounded-2xl">Salvar alterações</Button>
                  </div>
                </SectionBlock>

                <SectionBlock title="Preferências do app" description="Ajustes de experiência e notificações.">
                  <div className="space-y-3 text-sm text-slate-600">
                    <div className="rounded-2xl border p-4">Receber lembretes de treino</div>
                    <div className="rounded-2xl border p-4">Receber aviso de novo conteúdo de estudo</div>
                    <div className="rounded-2xl border p-4">Receber alertas do fórum</div>
                    <div className="rounded-2xl border p-4">Notificações de jogos cadastrados</div>
                  </div>
                </SectionBlock>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
