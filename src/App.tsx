
import { useMemo, useState } from "react";
import type React from "react";
import {
  Search, Bell, LayoutDashboard, BriefcaseBusiness,
  Users, MessageCircle, UserRound, Plus, ArrowUpRight,
  MapPin, Clock, Bookmark, Sparkles, SlidersHorizontal,
  Menu, X, ChevronRight, GraduationCap, Send,
  Palette, Code2, Megaphone, Camera, Check, Handshake
} from "lucide-react";

type Gig = {
  id: number;
  title: string;
  company: string;
  category: string;
  type: "Paid" | "Skill exchange";
  payment: string;
  location: string;
  time: string;
  description: string;
  skills: string[];
  initials: string;
  color: string;
};

const gigs: Gig[] = [
  {
    id: 1,
    title: "Social Media Assistant",
    company: "Studio North",
    category: "Marketing",
    type: "Paid",
    payment: "€15 / hour",
    location: "Remote",
    time: "2 days ago",
    description: "Help us create engaging social content for a growing creative brand.",
    skills: ["Social Media", "Content", "Canva"],
    initials: "SN",
    color: "bg-violet-100 text-violet-700",
  },
  {
    id: 2,
    title: "Logo Design Collaboration",
    company: "Startup Circle",
    category: "Design",
    type: "Skill exchange",
    payment: "Business mentoring",
    location: "Remote",
    time: "5 hours ago",
    description: "Design a startup logo and receive mentoring on building your own business.",
    skills: ["Figma", "Branding", "Design"],
    initials: "SC",
    color: "bg-orange-100 text-orange-700",
  },
  {
    id: 3,
    title: "Junior Web Developer",
    company: "Pixel Labs",
    category: "Technology",
    type: "Paid",
    payment: "€20 / hour",
    location: "Hybrid",
    time: "1 day ago",
    description: "Help develop landing pages and improve our customer experience.",
    skills: ["React", "CSS", "JavaScript"],
    initials: "PL",
    color: "bg-blue-100 text-blue-700",
  },
  {
    id: 4,
    title: "Photography for Events",
    company: "Campus Collective",
    category: "Creative",
    type: "Skill exchange",
    payment: "Video editing lessons",
    location: "On-site",
    time: "3 days ago",
    description: "Photograph student events and learn video editing from our creative team.",
    skills: ["Photography", "Lightroom"],
    initials: "CC",
    color: "bg-emerald-100 text-emerald-700",
  },
];

const students = [
  { name: "Sarah Müller", role: "Graphic Designer", skills: ["Figma", "Branding"], initials: "SM", color: "bg-pink-100 text-pink-700" },
  { name: "David Weber", role: "Web Developer", skills: ["React", "JavaScript"], initials: "DW", color: "bg-blue-100 text-blue-700" },
  { name: "Emma Fischer", role: "Marketing Student", skills: ["Social Media", "Content"], initials: "EF", color: "bg-amber-100 text-amber-700" },
];

const categories = ["All", "Technology", "Design", "Marketing", "Creative"];

type View = "Dashboard" | "Discover gigs" | "Communities" | "Messages" | "My profile";

function App() {
  const [activeView, setActiveView] = useState<View>("Dashboard");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [saved, setSaved] = useState<number[]>([]);
  const [selectedGig, setSelectedGig] = useState<Gig | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [customGigs, setCustomGigs] = useState<Gig[]>([]);
  const [messageText, setMessageText] = useState("");
  const [messages, setMessages] = useState([
    { from: "Sarah Müller", text: "Hey! I'd love to collaborate on your next project.", own: false },
    { from: "You", text: "That sounds great! Let's discuss it.", own: true },
  ]);
  const [newGig, setNewGig] = useState({
    title: "",
    company: "",
    category: "Design",
    type: "Paid" as "Paid" | "Skill exchange",
    payment: "",
    description: "",
  });

  const allGigs = [...customGigs, ...gigs];

  const filteredGigs = useMemo(() => {
    return allGigs.filter((gig) => {
      const term = search.toLowerCase();
      const matchesSearch =
        gig.title.toLowerCase().includes(term) ||
        gig.company.toLowerCase().includes(term) ||
        gig.skills.join(" ").toLowerCase().includes(term);

      return (
        matchesSearch &&
        (category === "All" || gig.category === category) &&
        (typeFilter === "All" || gig.type === typeFilter)
      );
    });
  }, [allGigs, search, category, typeFilter]);

  const navigation: { name: View; icon: typeof LayoutDashboard }[] = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Discover gigs", icon: BriefcaseBusiness },
    { name: "Communities", icon: Users },
    { name: "Messages", icon: MessageCircle },
    { name: "My profile", icon: UserRound },
  ];

  function toggleSaved(id: number) {
    setSaved((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  function createGig(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const gig: Gig = {
      id: Date.now(),
      ...newGig,
      location: "Remote",
      time: "Just now",
      skills: [newGig.category],
      initials: newGig.company.slice(0, 2).toUpperCase(),
      color: "bg-violet-100 text-violet-700",
    };
    setCustomGigs((current) => [gig, ...current]);
    setShowCreate(false);
    setNewGig({
      title: "",
      company: "",
      category: "Design",
      type: "Paid",
      payment: "",
      description: "",
    });
    setActiveView("Discover gigs");
  }

  function sendMessage(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!messageText.trim()) return;
    setMessages((current) => [
      ...current,
      { from: "You", text: messageText, own: true },
    ]);
    setMessageText("");
  }

  function navigate(view: View) {
    setActiveView(view);
    setMobileMenu(false);
  }

  return (
    <div className="min-h-screen bg-[#F8F9FC] text-slate-900">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-[250px] flex-col border-r border-slate-200 bg-white transition-transform duration-200 lg:translate-x-0 ${mobileMenu ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-[76px] items-center justify-between border-b border-slate-100 px-7">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600 text-white">
              <Sparkles size={20} />
            </div>
            <span className="text-xl font-bold tracking-tight">Tandem<span className="text-violet-600">.</span></span>
          </div>
          <button onClick={() => setMobileMenu(false)} className="lg:hidden">
            <X size={21} />
          </button>
        </div>

        <div className="px-4 pt-8">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">Workspace</p>
          <nav className="space-y-1">
            {navigation.map(({ name, icon: Icon }) => (
              <button
                key={name}
                onClick={() => navigate(name)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                  activeView === name
                    ? "bg-violet-50 text-violet-700"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <Icon size={19} />
                {name}
                {name === "Messages" && (
                  <span className="ml-auto rounded-full bg-violet-600 px-2 py-0.5 text-[10px] text-white">2</span>
                )}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-9 px-7">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">Your communities</p>
          {["Design Club", "Tech & Coding", "Entrepreneurs"].map((item, i) => (
            <button key={item} onClick={() => navigate("Communities")} className="mb-3 flex items-center gap-3 text-sm text-slate-500 hover:text-violet-700">
              <span className={`h-2 w-2 rounded-full ${["bg-violet-500", "bg-blue-500", "bg-orange-500"][i]}`} />
              {item}
            </button>
          ))}
        </div>

        <div className="mt-auto border-t border-slate-100 p-4">
          <div className="flex items-center gap-3 rounded-xl p-2 hover:bg-slate-50">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-sm font-bold text-amber-800">AK</div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">Alex Kim</p>
              <p className="text-xs text-slate-400">Student account</p>
            </div>
            <button onClick={() => navigate("My profile")} className="text-slate-400 hover:text-violet-600"><ArrowUpRight size={17} /></button>
          </div>
        </div>
      </aside>

      {mobileMenu && <button aria-label="Close menu" onClick={() => setMobileMenu(false)} className="fixed inset-0 z-30 bg-slate-950/30 lg:hidden" />}

      {/* Main */}
      <main className="min-h-screen lg:ml-[250px]">
        <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-slate-200/80 bg-white/90 px-5 backdrop-blur-md sm:px-8 lg:px-10">
          <div className="flex items-center gap-3">
            <button onClick={() => setMobileMenu(true)} className="rounded-lg p-2 hover:bg-slate-100 lg:hidden"><Menu size={21} /></button>
            <div>
              <p className="text-sm font-semibold text-slate-800">{activeView}</p>
              <p className="hidden text-xs text-slate-400 sm:block">Your space to connect and grow.</p>
            </div>
          </div>
          <div className="flex items-center gap-3 sm:gap-5">
            <button className="relative rounded-xl p-2 text-slate-500 hover:bg-slate-100">
              <Bell size={19} />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full border-2 border-white bg-violet-600" />
            </button>
            <button onClick={() => navigate("My profile")} className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-100 text-xs font-bold text-amber-800">AK</button>
          </div>
        </header>

        <div className="mx-auto max-w-[1450px] px-5 py-7 sm:px-8 sm:py-9 lg:px-10">
          {activeView === "Dashboard" && (
            <Dashboard
              gigs={allGigs.slice(0, 3)}
              saved={saved}
              toggleSaved={toggleSaved}
              onDiscover={() => navigate("Discover gigs")}
              onCreate={() => setShowCreate(true)}
              onSelect={setSelectedGig}
              onNavigate={navigate}
            />
          )}

          {activeView === "Discover gigs" && (
            <section>
              <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-violet-600">Opportunities</p>
                  <h1 className="text-3xl font-bold tracking-tight">Discover gigs</h1>
                  <p className="mt-2 text-sm text-slate-500">Find projects that match your skills and ambitions.</p>
                </div>
                <button onClick={() => setShowCreate(true)} className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-violet-700"><Plus size={17} /> Post a gig</button>
              </div>

              <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search jobs, skills or companies..." className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-3 text-sm outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100" />
                </div>
                <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-600 outline-none focus:border-violet-400">
                  <option value="All">All opportunities</option>
                  <option value="Paid">Paid gigs</option>
                  <option value="Skill exchange">Skill exchange</option>
                </select>
              </div>

              <div className="mb-6 flex flex-wrap gap-2">
                {categories.map((item) => (
                  <button key={item} onClick={() => setCategory(item)} className={`rounded-full px-4 py-2 text-xs font-semibold transition ${category === item ? "bg-violet-600 text-white" : "border border-slate-200 bg-white text-slate-500 hover:border-violet-200 hover:text-violet-700"}`}>{item}</button>
                ))}
              </div>

              <p className="mb-4 text-sm text-slate-500">{filteredGigs.length} opportunities found</p>
              <div className="grid gap-4 xl:grid-cols-2">
                {filteredGigs.map((gig) => (
                  <GigCard key={gig.id} gig={gig} saved={saved.includes(gig.id)} onSave={() => toggleSaved(gig.id)} onSelect={() => setSelectedGig(gig)} />
                ))}
              </div>
              {filteredGigs.length === 0 && <EmptyState />}
            </section>
          )}

          {activeView === "Communities" && <Communities />}
          {activeView === "Messages" && (
            <Messages messages={messages} text={messageText} setText={setMessageText} onSend={sendMessage} />
          )}
          {activeView === "My profile" && <Profile onEdit={() => alert("Profile editing will be added in the next milestone.")} />}
        </div>
      </main>

      {/* Create gig modal */}
      {showCreate && (
        <Modal title="Post a new opportunity" onClose={() => setShowCreate(false)}>
          <form onSubmit={createGig} className="space-y-4">
            <Field label="Gig title">
              <input required value={newGig.title} onChange={(e) => setNewGig({ ...newGig, title: e.target.value })} placeholder="e.g. Junior Graphic Designer" className="form-input" />
            </Field>
            <Field label="Your name or organisation">
              <input required value={newGig.company} onChange={(e) => setNewGig({ ...newGig, company: e.target.value })} placeholder="e.g. My Startup" className="form-input" />
            </Field>
            <Field label="Category">
              <select value={newGig.category} onChange={(e) => setNewGig({ ...newGig, category: e.target.value })} className="form-input">
                {categories.slice(1).map((item) => <option key={item}>{item}</option>)}
              </select>
            </Field>
            <Field label="Payment type">
              <select value={newGig.type} onChange={(e) => setNewGig({ ...newGig, type: e.target.value as "Paid" | "Skill exchange" })} className="form-input">
                <option value="Paid">Paid gig</option>
                <option value="Skill exchange">Skill exchange</option>
              </select>
            </Field>
            <Field label={newGig.type === "Paid" ? "Payment (e.g. €15/hour)" : "What do you offer in exchange?"}>
              <input required value={newGig.payment} onChange={(e) => setNewGig({ ...newGig, payment: e.target.value })} placeholder={newGig.type === "Paid" ? "€15 / hour" : "e.g. 2 hours of coding lessons"} className="form-input" />
            </Field>
            <Field label="Description">
              <textarea required rows={3} value={newGig.description} onChange={(e) => setNewGig({ ...newGig, description: e.target.value })} placeholder="Describe the opportunity..." className="form-input resize-none" />
            </Field>
            <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 py-3 text-sm font-semibold text-white hover:bg-violet-700"><Plus size={17} /> Publish opportunity</button>
          </form>
        </Modal>
      )}

      {/* Gig details modal */}
      {selectedGig && (
        <Modal title="Opportunity details" onClose={() => setSelectedGig(null)}>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl text-sm font-bold ${selectedGig.color}`}>{selectedGig.initials}</div>
              <div>
                <h3 className="font-bold">{selectedGig.title}</h3>
                <p className="text-sm text-slate-500">{selectedGig.company}</p>
              </div>
            </div>
            <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${selectedGig.type === "Paid" ? "bg-emerald-50 text-emerald-700" : "bg-violet-50 text-violet-700"}`}>{selectedGig.type}</span>
            <p className="text-sm leading-6 text-slate-600">{selectedGig.description}</p>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="mb-1 text-xs text-slate-400">{selectedGig.type === "Paid" ? "Compensation" : "Exchange offered"}</p>
              <p className="font-semibold">{selectedGig.payment}</p>
            </div>
            <div className="flex flex-wrap gap-2">{selectedGig.skills.map((skill) => <span key={skill} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs text-slate-600">{skill}</span>)}</div>
            <button onClick={() => { setSelectedGig(null); navigate("Messages"); }} className="w-full rounded-xl bg-violet-600 py-3 text-sm font-semibold text-white hover:bg-violet-700">Contact poster</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

function Dashboard({ gigs, saved, toggleSaved, onDiscover, onCreate, onSelect, onNavigate }: {
  gigs: Gig[];
  saved: number[];
  toggleSaved: (id: number) => void;
  onDiscover: () => void;
  onCreate: () => void;
  onSelect: (gig: Gig) => void;
  onNavigate: (view: View) => void;
}) {
  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-violet-600">Tuesday, welcome back</p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-[34px]">Good morning, Alex <span>👋</span></h1>
          <p className="mt-2 text-sm text-slate-500">Your next opportunity starts with a connection.</p>
        </div>
        <button onClick={onCreate} className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-700"><Plus size={17} /> Post an opportunity</button>
      </div>

      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-violet-700 to-indigo-600 p-7 text-white sm:p-9">
        <div className="relative z-10 max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium text-violet-100"><Sparkles size={14} /> Grow through collaboration</span>
          <h2 className="mt-5 text-2xl font-bold leading-tight sm:text-3xl">Your skills have value.<br />Find out where they can take you.</h2>
          <p className="mt-3 max-w-md text-sm leading-6 text-violet-100">Discover paid gigs, exchange knowledge and connect with people who share your ambitions.</p>
          <button onClick={onDiscover} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-violet-700 hover:bg-violet-50">Explore opportunities <ArrowUpRight size={17} /></button>
        </div>
        <div className="pointer-events-none absolute -right-10 -top-20 h-72 w-72 rounded-full border-[40px] border-white/10" />
        <div className="pointer-events-none absolute -bottom-28 right-40 h-60 w-60 rounded-full border-[35px] border-white/10" />
        <Sparkles className="absolute bottom-8 right-12 hidden text-white/25 sm:block" size={65} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat icon={BriefcaseBusiness} label="Open opportunities" value="24" detail="+4 this week" />
        <Stat icon={Users} label="Your connections" value="12" detail="People in your network" />
        <Stat icon={Bookmark} label="Saved opportunities" value={String(saved.length)} detail="Keep track of your picks" />
        <Stat icon={Handshake} label="Skill exchanges" value="8" detail="Active in your community" />
      </div>

      <div className="grid gap-8 xl:grid-cols-[1fr_320px]">
        <section>
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold">Recommended for you</h2>
              <p className="mt-1 text-xs text-slate-400">Opportunities to match your interests</p>
            </div>
            <button onClick={onDiscover} className="flex items-center gap-1 text-xs font-semibold text-violet-600 hover:text-violet-800">View all <ChevronRight size={15} /></button>
          </div>
          <div className="space-y-4">
            {gigs.map((gig) => <GigCard key={gig.id} gig={gig} saved={saved.includes(gig.id)} onSave={() => toggleSaved(gig.id)} onSelect={() => onSelect(gig)} />)}
          </div>
        </section>

        <aside className="space-y-7">
          <section className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-bold">People to connect with</h2>
              <Users size={18} className="text-slate-400" />
            </div>
            <div className="space-y-5">
              {students.map((student) => (
                <div key={student.name} className="flex items-center gap-3">
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${student.color}`}>{student.initials}</div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{student.name}</p>
                    <p className="text-xs text-slate-400">{student.role}</p>
                  </div>
                  <button onClick={() => onNavigate("Messages")} className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:border-violet-200 hover:text-violet-600"><MessageCircle size={16} /></button>
                </div>
              ))}
            </div>
            <button onClick={() => onNavigate("Communities")} className="mt-5 w-full rounded-xl bg-slate-50 py-2.5 text-xs font-semibold text-slate-600 hover:bg-violet-50 hover:text-violet-700">Explore your network</button>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="font-bold">Your communities</h2>
            <p className="mt-1 text-xs text-slate-400">Learn and grow together</p>
            <div className="mt-4 space-y-3">
              {[{ name: "Design Club", members: "128 members", icon: Palette, color: "bg-violet-50 text-violet-600" }, { name: "Tech & Coding", members: "246 members", icon: Code2, color: "bg-blue-50 text-blue-600" }, { name: "Marketing Hub", members: "94 members", icon: Megaphone, color: "bg-orange-50 text-orange-600" }].map(({ name, members, icon: Icon, color }) => (
                <button key={name} onClick={() => onNavigate("Communities")} className="flex w-full items-center gap-3 text-left">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${color}`}><Icon size={18} /></div>
                  <div className="flex-1"><p className="text-sm font-semibold">{name}</p><p className="text-xs text-slate-400">{members}</p></div>
                  <ChevronRight size={16} className="text-slate-400" />
                </button>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}

function GigCard({ gig, saved, onSave, onSelect }: {
  gig: Gig;
  saved: boolean;
  onSave: () => void;
  onSelect: () => void;
}) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-violet-200 hover:shadow-md sm:p-6">
      <div className="flex items-start gap-3">
        <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${gig.color}`}>{gig.initials}</div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-bold">{gig.title}</h3>
            <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${gig.type === "Paid" ? "bg-emerald-50 text-emerald-700" : "bg-violet-50 text-violet-700"}`}>{gig.type}</span>
          </div>
          <p className="mt-1 text-xs text-slate-400">{gig.company} · {gig.category}</p>
        </div>
        <button onClick={onSave} aria-label="Save opportunity" className={`rounded-lg p-2 transition ${saved ? "bg-violet-50 text-violet-600" : "text-slate-400 hover:bg-slate-50 hover:text-violet-600"}`}><Bookmark size={18} fill={saved ? "currentColor" : "none"} /></button>
      </div>
      <p className="mt-4 text-sm leading-6 text-slate-500">{gig.description}</p>
      <div className="mt-4 flex flex-wrap gap-2">{gig.skills.map((skill) => <span key={skill} className="rounded-md bg-slate-50 px-2.5 py-1.5 text-[11px] font-medium text-slate-500">{skill}</span>)}</div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <div>
          <p className="text-sm font-bold text-slate-800">{gig.payment}</p>
          <p className="mt-1 flex items-center gap-2 text-[11px] text-slate-400"><MapPin size={12} />{gig.location}<span>·</span><Clock size={12} />{gig.time}</p>
        </div>
        <button onClick={onSelect} className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700">View details</button>
      </div>
    </article>
  );
}

function Stat({ icon: Icon, label, value, detail }: {
  icon: typeof BriefcaseBusiness;
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-slate-500">{label}</p>
        <div className="rounded-lg bg-violet-50 p-2 text-violet-600"><Icon size={17} /></div>
      </div>
      <p className="mt-3 text-3xl font-bold tracking-tight">{value}</p>
      <p className="mt-1 text-[11px] text-slate-400">{detail}</p>
    </div>
  );
}

function Communities() {
  const [joined, setJoined] = useState<string[]>(["Tech & Coding"]);
  const groups = [
    { name: "Design Club", description: "Share creative ideas, build portfolios and collaborate on design projects.", members: 128, icon: Palette, color: "bg-violet-100 text-violet-700", tag: "Creative" },
    { name: "Tech & Coding", description: "Learn programming, find project partners and build something together.", members: 246, icon: Code2, color: "bg-blue-100 text-blue-700", tag: "Technology" },
    { name: "Marketing Hub", description: "Explore digital marketing, content creation and growth strategies.", members: 94, icon: Megaphone, color: "bg-orange-100 text-orange-700", tag: "Marketing" },
    { name: "Photography Circle", description: "Meet visual storytellers and exchange creative techniques.", members: 76, icon: Camera, color: "bg-emerald-100 text-emerald-700", tag: "Creative" },
  ];
  return (
    <section>
      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-violet-600">Find your people</p>
      <h1 className="text-3xl font-bold">Communities</h1>
      <p className="mt-2 text-sm text-slate-500">Connect with people who share your interests.</p>
      <div className="mt-7 grid gap-4 md:grid-cols-2">
        {groups.map(({ name, description, members, icon: Icon, color, tag }) => (
          <div key={name} className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between">
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${color}`}><Icon size={22} /></div>
              <span className="rounded-full bg-slate-50 px-3 py-1 text-xs text-slate-500">{tag}</span>
            </div>
            <h2 className="mt-5 text-lg font-bold">{name}</h2>
            <p className="mt-2 min-h-12 text-sm leading-6 text-slate-500">{description}</p>
            <p className="mt-4 text-xs text-slate-400">{members} members</p>
            <button onClick={() => setJoined((current) => current.includes(name) ? current.filter((item) => item !== name) : [...current, name])} className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold ${joined.includes(name) ? "border border-violet-200 bg-violet-50 text-violet-700" : "bg-violet-600 text-white hover:bg-violet-700"}`}>
              {joined.includes(name) ? <><Check size={16} /> Joined</> : <><Plus size={16} /> Join community</>}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

function Messages({ messages, text, setText, onSend }: {
  messages: { from: string; text: string; own: boolean }[];
  text: string;
  setText: (value: string) => void;
  onSend: (e: React.FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <section>
      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-violet-600">Stay connected</p>
      <h1 className="text-3xl font-bold">Messages</h1>
      <div className="mt-7 grid min-h-[550px] overflow-hidden rounded-2xl border border-slate-200 bg-white md:grid-cols-[260px_1fr]">
        <div className="border-b border-slate-100 p-4 md:border-b-0 md:border-r">
          <p className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-400">Conversations</p>
          <div className="flex items-center gap-3 rounded-xl bg-violet-50 p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-100 text-xs font-bold text-pink-700">SM</div>
            <div><p className="text-sm font-semibold">Sarah Müller</p><p className="text-xs text-slate-400">Design student</p></div>
          </div>
        </div>
        <div className="flex min-h-[500px] flex-col">
          <div className="border-b border-slate-100 p-4">
            <p className="font-semibold">Sarah Müller</p>
            <p className="text-xs text-emerald-600">Demo conversation</p>
          </div>
          <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-5">
            {messages.map((message, index) => (
              <div key={index} className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-6 ${message.own ? "ml-auto bg-violet-600 text-white" : "bg-slate-100 text-slate-700"}`}>
                {!message.own && <p className="mb-1 text-[10px] font-bold text-slate-400">{message.from}</p>}
                {message.text}
              </div>
            ))}
          </div>
          <form onSubmit={onSend} className="flex gap-2 border-t border-slate-100 p-4">
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Write a message..." className="min-w-0 flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-violet-400" />
            <button type="submit" className="rounded-xl bg-violet-600 px-4 text-white hover:bg-violet-700"><Send size={17} /></button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Profile({ onEdit }: { onEdit: () => void }) {
  const skills = ["Figma", "Social Media", "Content Creation", "Canva", "Communication"];
  return (
    <section className="max-w-3xl">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-violet-600">Your professional identity</p>
      <h1 className="text-3xl font-bold">My profile</h1>
      <div className="mt-7 overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="h-28 bg-gradient-to-r from-violet-600 to-indigo-500" />
        <div className="px-6 pb-7">
          <div className="-mt-10 flex flex-wrap items-end justify-between gap-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl border-4 border-white bg-amber-100 text-2xl font-bold text-amber-800">AK</div>
            <button onClick={onEdit} className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold hover:bg-slate-50">Edit profile</button>
          </div>
          <h2 className="mt-4 text-xl font-bold">Alex Kim</h2>
          <p className="mt-1 text-sm text-slate-500">Business & Marketing Student</p>
          <p className="mt-3 flex items-center gap-2 text-xs text-slate-400"><MapPin size={14} /> Munich, Germany <span>·</span><GraduationCap size={14} /> University student</p>
          <div className="my-6 border-t border-slate-100" />
          <h3 className="font-bold">About me</h3>
          <p className="mt-2 text-sm leading-6 text-slate-500">Creative and curious student interested in marketing, entrepreneurship and building meaningful projects with others.</p>
          <h3 className="mt-7 font-bold">My skills</h3>
          <div className="mt-3 flex flex-wrap gap-2">{skills.map((skill) => <span key={skill} className="rounded-full bg-violet-50 px-3 py-2 text-xs font-medium text-violet-700">{skill}</span>)}</div>
          <h3 className="mt-7 font-bold">Interests</h3>
          <div className="mt-3 flex flex-wrap gap-2">{["Startups", "Design", "Networking", "Technology"].map((item) => <span key={item} className="rounded-full bg-slate-100 px-3 py-2 text-xs text-slate-600">{item}</span>)}</div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block space-y-2"><span className="text-xs font-semibold text-slate-600">{label}</span>{children}</label>;
}

function Modal({ title, children, onClose }: { title: string; children: React.ReactNode; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/40 p-4 backdrop-blur-sm" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="my-auto w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl sm:p-7">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-bold">{title}</h2>
          <button onClick={onClose} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"><X size={19} /></button>
        </div>
        {children}
      </div>
    </div>
  );
}

function EmptyState() {
  return <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center"><SlidersHorizontal className="mx-auto text-slate-300" size={30} /><p className="mt-3 font-semibold">No opportunities found</p><p className="mt-1 text-sm text-slate-400">Try changing your search or filters.</p></div>;
}

export default App;
