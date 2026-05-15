import { useState } from "react";
import Icon from "@/components/ui/icon";

const HERO_IMG = "https://cdn.ezst.app/projects/a990ebee-041d-44b9-8aeb-bbfc4fe3d300/files/efbd78c0-d733-4a90-8356-a79521c544e0.jpg";
const SCI_FI_IMG = "https://cdn.ezst.app/projects/a990ebee-041d-44b9-8aeb-bbfc4fe3d300/files/9218a3dd-ead9-423b-b670-c48d91ea013f.jpg";
const THRILLER_IMG = "https://cdn.ezst.app/projects/a990ebee-041d-44b9-8aeb-bbfc4fe3d300/files/8cdbcc5d-82a7-484a-8c96-3456c5ed68e7.jpg";

const MOVIES = [
  { id: 1, title: "Neon Horizon", genre: "Sci-Fi", year: 2024, rating: 9.1, duration: "2h 18m", img: SCI_FI_IMG, downloaded: false },
  { id: 2, title: "Dark Meridian", genre: "Thriller", year: 2024, rating: 8.7, duration: "1h 54m", img: THRILLER_IMG, downloaded: true },
  { id: 3, title: "Stellar Drift", genre: "Action", year: 2023, rating: 8.4, duration: "2h 05m", img: HERO_IMG, downloaded: false },
  { id: 4, title: "Crimson Abyss", genre: "Drama", year: 2024, rating: 8.9, duration: "1h 47m", img: THRILLER_IMG, downloaded: false },
  { id: 5, title: "Void Runner", genre: "Sci-Fi", year: 2023, rating: 7.8, duration: "2h 12m", img: SCI_FI_IMG, downloaded: true },
  { id: 6, title: "Eclipse Protocol", genre: "Action", year: 2024, rating: 8.2, duration: "1h 58m", img: HERO_IMG, downloaded: false },
  { id: 7, title: "Shadow Falls", genre: "Horror", year: 2024, rating: 7.5, duration: "1h 42m", img: THRILLER_IMG, downloaded: false },
  { id: 8, title: "Ultrawave", genre: "Sci-Fi", year: 2023, rating: 8.6, duration: "2h 24m", img: SCI_FI_IMG, downloaded: true },
];

const TRENDING = [
  { id: 9, title: "Apex Paradox", rank: 1, img: SCI_FI_IMG, views: "2.4M" },
  { id: 10, title: "Night Protocol", rank: 2, img: THRILLER_IMG, views: "1.8M" },
  { id: 11, title: "Cosmic Rift", rank: 3, img: HERO_IMG, views: "1.5M" },
  { id: 12, title: "Signal Lost", rank: 4, img: SCI_FI_IMG, views: "1.2M" },
  { id: 13, title: "Red Circuit", rank: 5, img: THRILLER_IMG, views: "980K" },
];

const GENRES = ["All", "Sci-Fi", "Action", "Drama", "Horror", "Thriller", "Comedy"];

type Tab = "home" | "search" | "watchlist" | "trending" | "profile" | "settings" | "browse";

export default function Index() {
  const [activeTab, setActiveTab] = useState<Tab>("home");
  const [playerOpen, setPlayerOpen] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(MOVIES[0]);
  const [watchlist, setWatchlist] = useState<number[]>([2, 5]);
  const [downloads, setDownloads] = useState<number[]>([2, 5, 8]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeGenre, setActiveGenre] = useState("All");
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(34);
  const [volume, setVolume] = useState(80);
  const [notifications, setNotifications] = useState(true);
  const [autoplay, setAutoplay] = useState(true);
  const [quality, setQuality] = useState("4K Ultra HD");

  const toggleWatchlist = (id: number) => {
    setWatchlist(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const toggleDownload = (id: number) => {
    setDownloads(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const openPlayer = (movie: typeof MOVIES[0]) => {
    setSelectedMovie(movie);
    setPlayerOpen(true);
    setIsPlaying(true);
    setProgress(0);
  };

  const filteredMovies = MOVIES.filter(m => {
    const matchSearch = m.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchGenre = activeGenre === "All" || m.genre === activeGenre;
    return matchSearch && matchGenre;
  });

  const watchlistMovies = MOVIES.filter(m => watchlist.includes(m.id));
  const downloadedMovies = MOVIES.filter(m => downloads.includes(m.id));

  return (
    <div className="min-h-screen noise" style={{ background: "var(--sv-bg)", fontFamily: "'DM Sans', sans-serif" }}>

      {/* Video Player Modal */}
      {playerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center animate-fade-in" style={{ background: "rgba(0,0,0,0.95)" }}>
          <div className="w-full max-w-5xl mx-4">
            <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: "16/9", background: "#000" }}>
              <img src={selectedMovie.img} alt={selectedMovie.title} className="w-full h-full object-cover opacity-60" />

              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-20 h-20 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{ background: "rgba(232,255,71,0.15)", border: "2px solid var(--sv-neon)", backdropFilter: "blur(8px)" }}
                >
                  <Icon name={isPlaying ? "Pause" : "Play"} size={32} style={{ color: "var(--sv-neon)" }} />
                </button>
              </div>

              <div className="absolute top-0 left-0 right-0 p-5 flex items-center justify-between" style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.8), transparent)" }}>
                <div>
                  <h2 className="font-syne font-bold text-xl text-white">{selectedMovie.title}</h2>
                  <p className="text-sm" style={{ color: "var(--sv-muted)" }}>{selectedMovie.genre} • {selectedMovie.year} • {selectedMovie.duration}</p>
                </div>
                <button onClick={() => setPlayerOpen(false)} className="w-10 h-10 rounded-full flex items-center justify-center transition-colors hover:bg-white/10">
                  <Icon name="X" size={20} className="text-white" />
                </button>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-5" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.9), transparent)" }}>
                <div className="mb-3 flex items-center gap-3">
                  <span className="text-xs text-white/60 font-mono">{Math.floor(progress * 1.2)}:00</span>
                  <input
                    type="range" min="0" max="100" value={progress}
                    onChange={e => setProgress(Number(e.target.value))}
                    className="progress-bar flex-1"
                    style={{ background: `linear-gradient(to right, var(--sv-neon) ${progress}%, rgba(255,255,255,0.15) ${progress}%)` }}
                  />
                  <span className="text-xs text-white/60 font-mono">{selectedMovie.duration}</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
                      style={{ background: "var(--sv-neon)" }}
                    >
                      <Icon name={isPlaying ? "Pause" : "Play"} size={18} style={{ color: "#080b14" }} />
                    </button>
                    <button className="text-white/70 hover:text-white transition-colors">
                      <Icon name="SkipForward" size={20} />
                    </button>
                    <div className="flex items-center gap-2">
                      <Icon name="Volume2" size={16} className="text-white/60" />
                      <input
                        type="range" min="0" max="100" value={volume}
                        onChange={e => setVolume(Number(e.target.value))}
                        className="progress-bar w-20"
                        style={{ background: `linear-gradient(to right, var(--sv-teal) ${volume}%, rgba(255,255,255,0.15) ${volume}%)` }}
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button className="text-white/70 hover:text-white transition-colors">
                      <Icon name="Settings" size={18} />
                    </button>
                    <button className="text-white/70 hover:text-white transition-colors">
                      <Icon name="Maximize" size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-3 rounded-xl p-4 flex items-center justify-between" style={{ background: "var(--sv-surface)" }}>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full" style={{ background: downloads.includes(selectedMovie.id) ? "var(--sv-teal)" : "var(--sv-muted)" }} />
                <span className="text-sm" style={{ color: downloads.includes(selectedMovie.id) ? "var(--sv-teal)" : "var(--sv-muted)" }}>
                  {downloads.includes(selectedMovie.id) ? "Downloaded for offline viewing" : "Not downloaded"}
                </span>
              </div>
              <button
                onClick={() => toggleDownload(selectedMovie.id)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all hover:scale-105"
                style={{
                  background: downloads.includes(selectedMovie.id) ? "rgba(255,107,53,0.15)" : "rgba(0,212,200,0.15)",
                  color: downloads.includes(selectedMovie.id) ? "var(--sv-orange)" : "var(--sv-teal)",
                  border: `1px solid ${downloads.includes(selectedMovie.id) ? "rgba(255,107,53,0.3)" : "rgba(0,212,200,0.3)"}`
                }}
              >
                <Icon name={downloads.includes(selectedMovie.id) ? "Trash2" : "Download"} size={15} />
                {downloads.includes(selectedMovie.id) ? "Remove Download" : "Download"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sidebar Navigation */}
      <div className="fixed left-0 top-0 bottom-0 w-20 flex flex-col items-center py-8 gap-1 z-40" style={{ background: "var(--sv-surface)", borderRight: "1px solid var(--sv-card-border)" }}>
        <div className="mb-8">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center neon-glow" style={{ background: "var(--sv-neon)" }}>
            <span className="font-syne font-black text-base" style={{ color: "#080b14" }}>S</span>
          </div>
        </div>

        {([
          { id: "home", icon: "Home", label: "Home" },
          { id: "browse", icon: "LayoutGrid", label: "Browse" },
          { id: "search", icon: "Search", label: "Search" },
          { id: "trending", icon: "TrendingUp", label: "Trend" },
          { id: "watchlist", icon: "Bookmark", label: "Saved" },
          { id: "profile", icon: "User", label: "Profile" },
          { id: "settings", icon: "Settings", label: "Config" },
        ] as { id: Tab; icon: string; label: string }[]).map(nav => (
          <button
            key={nav.id}
            onClick={() => setActiveTab(nav.id)}
            className="relative w-14 h-14 rounded-xl flex flex-col items-center justify-center gap-1 transition-all duration-200"
            style={{
              background: activeTab === nav.id ? "var(--sv-neon-dim)" : "transparent",
              color: activeTab === nav.id ? "var(--sv-neon)" : "var(--sv-muted)"
            }}
            title={nav.label}
          >
            <Icon name={nav.icon} size={20} />
            <span className="text-[9px] font-semibold tracking-wider uppercase">{nav.label}</span>
            {activeTab === nav.id && (
              <span className="absolute right-0 top-1/2 -translate-y-1/2 w-0.5 h-6 rounded-l-full" style={{ background: "var(--sv-neon)" }} />
            )}
          </button>
        ))}

        <div className="mt-auto">
          <button
            onClick={() => setActiveTab("watchlist")}
            className="relative w-14 h-14 rounded-xl flex flex-col items-center justify-center gap-1"
            style={{ color: "var(--sv-teal)" }}
            title="Downloads"
          >
            <Icon name="ArrowDownToLine" size={20} />
            {downloads.length > 0 && (
              <span className="absolute top-2 right-2 w-4 h-4 rounded-full text-[9px] font-bold flex items-center justify-center" style={{ background: "var(--sv-teal)", color: "#080b14" }}>
                {downloads.length}
              </span>
            )}
            <span className="text-[9px] font-semibold tracking-wider uppercase">DL</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="ml-20 min-h-screen">

        {/* HOME */}
        {activeTab === "home" && (
          <div className="animate-fade-up">
            <div className="relative h-[70vh] overflow-hidden">
              <img src={HERO_IMG} alt="Hero" className="w-full h-full object-cover" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(8,11,20,0.95) 40%, rgba(8,11,20,0.4) 100%), linear-gradient(to top, rgba(8,11,20,1) 0%, transparent 50%)" }} />

              <div className="absolute bottom-0 left-0 p-12 max-w-xl">
                <div className="flex items-center gap-2 mb-4">
                  <span className="genre-pill active">Featured</span>
                  <span className="genre-pill">Sci-Fi</span>
                  <span className="genre-pill">2024</span>
                </div>
                <h1 className="font-syne font-black text-5xl text-white mb-3 leading-tight">
                  Neon<br />Horizon
                </h1>
                <p className="text-base mb-6" style={{ color: "rgba(240,244,255,0.6)" }}>
                  In a world where reality and simulation blur, one hacker discovers the signal that controls everything — and must choose between the truth and survival.
                </p>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => openPlayer(MOVIES[0])}
                    className="flex items-center gap-2 px-6 py-3 rounded-xl font-syne font-bold text-base transition-all hover:scale-105 neon-glow"
                    style={{ background: "var(--sv-neon)", color: "#080b14" }}
                  >
                    <Icon name="Play" size={18} />
                    Watch Now
                  </button>
                  <button
                    onClick={() => toggleDownload(1)}
                    className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-base transition-all hover:scale-105"
                    style={{ background: "rgba(0,212,200,0.1)", color: "var(--sv-teal)", border: "1px solid rgba(0,212,200,0.3)" }}
                  >
                    <Icon name={downloads.includes(1) ? "CheckCircle" : "Download"} size={18} />
                    {downloads.includes(1) ? "Downloaded" : "Download"}
                  </button>
                  <button
                    onClick={() => toggleWatchlist(1)}
                    className="w-12 h-12 rounded-xl flex items-center justify-center transition-all hover:scale-110"
                    style={{ background: "rgba(255,255,255,0.06)", border: "1px solid var(--sv-card-border)", color: watchlist.includes(1) ? "var(--sv-neon)" : "var(--sv-muted)" }}
                  >
                    <Icon name={watchlist.includes(1) ? "BookmarkCheck" : "Bookmark"} size={18} />
                  </button>
                </div>
                <div className="flex items-center gap-6 mt-6">
                  <div className="flex items-center gap-1.5">
                    <Icon name="Star" size={14} style={{ color: "var(--sv-neon)" }} />
                    <span className="font-bold text-white">9.1</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Icon name="Clock" size={14} style={{ color: "var(--sv-muted)" }} />
                    <span className="text-sm" style={{ color: "var(--sv-muted)" }}>2h 18m</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Icon name="Eye" size={14} style={{ color: "var(--sv-muted)" }} />
                    <span className="text-sm" style={{ color: "var(--sv-muted)" }}>2.4M views</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-8 py-8">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-syne font-bold text-xl text-white">Continue Watching</h2>
                <button className="text-sm font-semibold" style={{ color: "var(--sv-neon)" }}>See all</button>
              </div>
              <div className="grid grid-cols-3 gap-4">
                {MOVIES.slice(0, 3).map(m => (
                  <div key={m.id} className="relative rounded-xl overflow-hidden cursor-pointer movie-card" style={{ background: "var(--sv-surface)" }} onClick={() => openPlayer(m)}>
                    <img src={m.img} alt={m.title} className="w-full h-32 object-cover" />
                    <div className="absolute inset-0 top-auto bottom-0 p-3" style={{ background: "linear-gradient(to top, rgba(8,11,20,0.95), transparent)" }}>
                      <div className="w-full h-0.5 rounded-full mb-2" style={{ background: "rgba(255,255,255,0.15)" }}>
                        <div className="h-full rounded-full" style={{ width: `${20 + m.id * 10}%`, background: "var(--sv-neon)" }} />
                      </div>
                      <p className="font-syne font-semibold text-sm text-white">{m.title}</p>
                      <p className="text-xs" style={{ color: "var(--sv-muted)" }}>{20 + m.id * 10}% watched</p>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: "var(--sv-neon)" }}>
                        <Icon name="Play" size={16} style={{ color: "#080b14" }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="px-8 pb-10">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-syne font-bold text-xl text-white">New Releases</h2>
                <button className="text-sm font-semibold" style={{ color: "var(--sv-neon)" }}>See all</button>
              </div>
              <div className="grid grid-cols-4 gap-4">
                {MOVIES.slice(4).map(m => (
                  <MovieCard key={m.id} movie={m} onPlay={openPlayer} onWatchlist={toggleWatchlist} onDownload={toggleDownload} inWatchlist={watchlist.includes(m.id)} downloaded={downloads.includes(m.id)} />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* BROWSE */}
        {activeTab === "browse" && (
          <div className="p-8 animate-fade-up">
            <h1 className="font-syne font-black text-3xl text-white mb-2">Browse</h1>
            <p className="mb-6" style={{ color: "var(--sv-muted)" }}>Explore our full catalog</p>
            <div className="flex gap-2 mb-8 flex-wrap">
              {GENRES.map(g => (
                <button key={g} className={`genre-pill ${activeGenre === g ? "active" : ""}`} onClick={() => setActiveGenre(g)}>{g}</button>
              ))}
            </div>
            <div className="grid grid-cols-4 gap-5">
              {filteredMovies.map(m => (
                <MovieCard key={m.id} movie={m} onPlay={openPlayer} onWatchlist={toggleWatchlist} onDownload={toggleDownload} inWatchlist={watchlist.includes(m.id)} downloaded={downloads.includes(m.id)} />
              ))}
              {filteredMovies.length === 0 && (
                <div className="col-span-4 py-20 text-center">
                  <Icon name="Film" size={40} style={{ color: "var(--sv-muted)" }} className="mx-auto mb-3" />
                  <p style={{ color: "var(--sv-muted)" }}>No movies in this category</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* SEARCH */}
        {activeTab === "search" && (
          <div className="p-8 animate-fade-up">
            <h1 className="font-syne font-black text-3xl text-white mb-2">Search</h1>
            <p className="mb-6" style={{ color: "var(--sv-muted)" }}>Find your next favorite film</p>
            <div className="relative mb-6">
              <Icon name="Search" size={20} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "var(--sv-muted)" }} />
              <input
                type="text"
                placeholder="Search movies, genres..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-5 py-4 rounded-xl text-base outline-none transition-all"
                style={{ background: "var(--sv-surface)", border: "1px solid var(--sv-card-border)", color: "var(--sv-text)", fontFamily: "'DM Sans', sans-serif" }}
              />
            </div>
            <div className="flex gap-2 mb-6 flex-wrap">
              {GENRES.map(g => (
                <button key={g} className={`genre-pill ${activeGenre === g ? "active" : ""}`} onClick={() => setActiveGenre(g)}>{g}</button>
              ))}
            </div>
            {!searchQuery && activeGenre === "All" && (
              <div className="mb-8">
                <h3 className="font-syne font-semibold text-white mb-4">Popular Searches</h3>
                <div className="flex flex-wrap gap-3">
                  {["Sci-Fi Action", "New 2024", "Award Winners", "Short Films", "Classics"].map(tag => (
                    <button
                      key={tag}
                      onClick={() => setSearchQuery(tag)}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm transition-all hover:scale-105"
                      style={{ background: "var(--sv-surface)", color: "var(--sv-text)", border: "1px solid var(--sv-card-border)" }}
                    >
                      <Icon name="TrendingUp" size={14} style={{ color: "var(--sv-neon)" }} />
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div className="grid grid-cols-4 gap-5">
              {filteredMovies.map(m => (
                <MovieCard key={m.id} movie={m} onPlay={openPlayer} onWatchlist={toggleWatchlist} onDownload={toggleDownload} inWatchlist={watchlist.includes(m.id)} downloaded={downloads.includes(m.id)} />
              ))}
            </div>
          </div>
        )}

        {/* WATCHLIST */}
        {activeTab === "watchlist" && (
          <div className="p-8 animate-fade-up">
            <h1 className="font-syne font-black text-3xl text-white mb-1">My Watchlist</h1>
            <p className="mb-8" style={{ color: "var(--sv-muted)" }}>{watchlistMovies.length} saved • {downloadedMovies.length} downloaded offline</p>

            <div className="mb-10">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "rgba(0,212,200,0.15)" }}>
                  <Icon name="ArrowDownToLine" size={16} style={{ color: "var(--sv-teal)" }} />
                </div>
                <div>
                  <h2 className="font-syne font-bold text-lg text-white">Downloaded</h2>
                  <p className="text-xs" style={{ color: "var(--sv-muted)" }}>Available offline — no internet needed</p>
                </div>
              </div>

              {downloadedMovies.length === 0 ? (
                <div className="rounded-xl p-8 text-center" style={{ background: "var(--sv-surface)", border: "1px dashed rgba(255,255,255,0.08)" }}>
                  <Icon name="Download" size={32} style={{ color: "var(--sv-muted)" }} className="mx-auto mb-3" />
                  <p className="font-semibold text-white mb-1">No downloads yet</p>
                  <p className="text-sm" style={{ color: "var(--sv-muted)" }}>Download movies to watch without internet</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {downloadedMovies.map(m => (
                    <div key={m.id} className="flex items-center gap-4 p-4 rounded-xl transition-all hover:scale-[1.01]" style={{ background: "var(--sv-surface)", border: "1px solid var(--sv-card-border)" }}>
                      <img src={m.img} alt={m.title} className="w-20 h-12 rounded-lg object-cover" />
                      <div className="flex-1">
                        <p className="font-syne font-semibold text-white">{m.title}</p>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="download-badge">Offline Ready</span>
                          <span className="text-xs" style={{ color: "var(--sv-muted)" }}>{m.duration} • ~1.8 GB</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button onClick={() => openPlayer(m)} className="w-9 h-9 rounded-lg flex items-center justify-center transition-all hover:scale-110" style={{ background: "var(--sv-neon)" }}>
                          <Icon name="Play" size={16} style={{ color: "#080b14" }} />
                        </button>
                        <button onClick={() => toggleDownload(m.id)} className="w-9 h-9 rounded-lg flex items-center justify-center transition-all hover:scale-110" style={{ background: "rgba(255,107,53,0.15)", color: "var(--sv-orange)" }}>
                          <Icon name="Trash2" size={15} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "rgba(232,255,71,0.1)" }}>
                  <Icon name="Bookmark" size={16} style={{ color: "var(--sv-neon)" }} />
                </div>
                <div>
                  <h2 className="font-syne font-bold text-lg text-white">Saved to Watch</h2>
                  <p className="text-xs" style={{ color: "var(--sv-muted)" }}>Your personal list</p>
                </div>
              </div>

              {watchlistMovies.length === 0 ? (
                <div className="rounded-xl p-8 text-center" style={{ background: "var(--sv-surface)", border: "1px dashed rgba(255,255,255,0.08)" }}>
                  <Icon name="BookmarkPlus" size={32} style={{ color: "var(--sv-muted)" }} className="mx-auto mb-3" />
                  <p className="font-semibold text-white mb-1">Nothing saved yet</p>
                  <p className="text-sm" style={{ color: "var(--sv-muted)" }}>Tap the bookmark icon on any movie</p>
                </div>
              ) : (
                <div className="grid grid-cols-4 gap-5">
                  {watchlistMovies.map(m => (
                    <MovieCard key={m.id} movie={m} onPlay={openPlayer} onWatchlist={toggleWatchlist} onDownload={toggleDownload} inWatchlist={watchlist.includes(m.id)} downloaded={downloads.includes(m.id)} />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TRENDING */}
        {activeTab === "trending" && (
          <div className="p-8 animate-fade-up">
            <h1 className="font-syne font-black text-3xl text-white mb-1">Trending Now</h1>
            <p className="mb-8" style={{ color: "var(--sv-muted)" }}>Updated every hour</p>

            <div className="space-y-3 mb-10">
              {TRENDING.map((t, i) => (
                <div
                  key={t.id}
                  className="flex items-center gap-5 p-4 rounded-xl cursor-pointer transition-all hover:scale-[1.01]"
                  style={{ background: "var(--sv-surface)", border: "1px solid var(--sv-card-border)" }}
                  onClick={() => openPlayer(MOVIES[i % MOVIES.length])}
                >
                  <span className="font-syne font-black text-4xl w-12 text-center" style={{ color: t.rank <= 3 ? "var(--sv-neon)" : "var(--sv-surface2)" }}>
                    {t.rank}
                  </span>
                  <img src={t.img} alt={t.title} className="w-24 h-14 rounded-lg object-cover" />
                  <div className="flex-1">
                    <p className="font-syne font-bold text-lg text-white">{t.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Icon name="Eye" size={13} style={{ color: "var(--sv-muted)" }} />
                      <span className="text-sm" style={{ color: "var(--sv-muted)" }}>{t.views} views this week</span>
                      {t.rank === 1 && <span className="genre-pill active ml-1" style={{ fontSize: "10px" }}>🔥 Hot</span>}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 px-3 py-1 rounded-lg" style={{ background: "rgba(232,255,71,0.08)" }}>
                      <Icon name="TrendingUp" size={12} style={{ color: "var(--sv-neon)" }} />
                      <span className="text-xs font-semibold" style={{ color: "var(--sv-neon)" }}>+{(6 - t.rank) * 12}%</span>
                    </div>
                    <Icon name="ChevronRight" size={18} style={{ color: "var(--sv-muted)" }} />
                  </div>
                </div>
              ))}
            </div>

            <h2 className="font-syne font-bold text-xl text-white mb-5">Top Rated This Month</h2>
            <div className="grid grid-cols-4 gap-5">
              {MOVIES.slice(0, 4).map(m => (
                <MovieCard key={m.id} movie={m} onPlay={openPlayer} onWatchlist={toggleWatchlist} onDownload={toggleDownload} inWatchlist={watchlist.includes(m.id)} downloaded={downloads.includes(m.id)} />
              ))}
            </div>
          </div>
        )}

        {/* PROFILE */}
        {activeTab === "profile" && (
          <div className="p-8 animate-fade-up max-w-2xl">
            <h1 className="font-syne font-black text-3xl text-white mb-8">My Profile</h1>

            <div className="flex items-center gap-6 mb-10">
              <div className="relative">
                <div className="w-24 h-24 rounded-2xl flex items-center justify-center font-syne font-black text-3xl" style={{ background: "linear-gradient(135deg, var(--sv-neon), var(--sv-teal))", color: "#080b14" }}>
                  J
                </div>
                <button className="absolute -bottom-2 -right-2 w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "var(--sv-surface2)", border: "2px solid var(--sv-bg)" }}>
                  <Icon name="Camera" size={14} style={{ color: "var(--sv-text)" }} />
                </button>
              </div>
              <div>
                <h2 className="font-syne font-bold text-2xl text-white">John Doe</h2>
                <p style={{ color: "var(--sv-muted)" }}>john.doe@email.com</p>
                <span className="inline-flex items-center gap-1 mt-2 px-3 py-1 rounded-full text-xs font-bold" style={{ background: "rgba(232,255,71,0.1)", color: "var(--sv-neon)" }}>
                  <Icon name="Zap" size={11} />
                  Premium Plan
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { label: "Watched", value: "142", icon: "Play" },
                { label: "Watchlist", value: `${watchlist.length}`, icon: "Bookmark" },
                { label: "Downloads", value: `${downloads.length}`, icon: "Download" },
              ].map(stat => (
                <div key={stat.label} className="rounded-xl p-5 text-center" style={{ background: "var(--sv-surface)", border: "1px solid var(--sv-card-border)" }}>
                  <Icon name={stat.icon} size={20} style={{ color: "var(--sv-neon)" }} className="mx-auto mb-2" />
                  <p className="font-syne font-black text-3xl text-white">{stat.value}</p>
                  <p className="text-xs mt-1" style={{ color: "var(--sv-muted)" }}>{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="space-y-2">
              {[
                { icon: "CreditCard", label: "Subscription Plan", value: "Premium • $12.99/mo" },
                { icon: "Monitor", label: "Connected Devices", value: "3 devices" },
                { icon: "History", label: "Watch History", value: "142 titles" },
                { icon: "Share2", label: "Refer a Friend", value: "Get 1 month free" },
              ].map(item => (
                <button key={item.label} className="w-full flex items-center gap-4 p-4 rounded-xl text-left transition-all hover:scale-[1.01]" style={{ background: "var(--sv-surface)", border: "1px solid var(--sv-card-border)" }}>
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "rgba(255,255,255,0.05)" }}>
                    <Icon name={item.icon} size={17} style={{ color: "var(--sv-neon)" }} />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-white text-sm">{item.label}</p>
                    <p className="text-xs" style={{ color: "var(--sv-muted)" }}>{item.value}</p>
                  </div>
                  <Icon name="ChevronRight" size={16} style={{ color: "var(--sv-muted)" }} />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* SETTINGS */}
        {activeTab === "settings" && (
          <div className="p-8 animate-fade-up max-w-2xl">
            <h1 className="font-syne font-black text-3xl text-white mb-8">Settings</h1>

            <SettingsSection title="Playback" icon="Play">
              <SettingsToggle label="Autoplay next episode" description="Automatically play the next episode" value={autoplay} onChange={setAutoplay} />
              <SettingsSelect label="Video Quality" description="Default streaming quality" value={quality} options={["4K Ultra HD", "Full HD 1080p", "HD 720p", "Auto"]} onChange={setQuality} />
              <div className="flex items-center justify-between py-3" style={{ borderBottom: "1px solid var(--sv-card-border)" }}>
                <div>
                  <p className="font-semibold text-white text-sm">Volume</p>
                  <p className="text-xs mt-0.5" style={{ color: "var(--sv-muted)" }}>Default volume level</p>
                </div>
                <div className="flex items-center gap-3">
                  <Icon name="Volume1" size={15} style={{ color: "var(--sv-muted)" }} />
                  <input
                    type="range" min="0" max="100" value={volume}
                    onChange={e => setVolume(Number(e.target.value))}
                    className="progress-bar w-28"
                    style={{ background: `linear-gradient(to right, var(--sv-neon) ${volume}%, rgba(255,255,255,0.15) ${volume}%)` }}
                  />
                  <span className="text-xs font-mono text-white w-8">{volume}%</span>
                </div>
              </div>
            </SettingsSection>

            <SettingsSection title="Downloads" icon="Download">
              <SettingsSelect label="Download Quality" description="Quality for offline downloads" value="HD 1080p" options={["4K Ultra HD", "HD 1080p", "HD 720p", "Standard"]} onChange={() => {}} />
              <SettingsToggle label="Download over Wi-Fi only" description="Saves your mobile data" value={true} onChange={() => {}} />
              <div className="py-3" style={{ borderBottom: "1px solid var(--sv-card-border)" }}>
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="font-semibold text-white text-sm">Storage Used</p>
                    <p className="text-xs mt-0.5" style={{ color: "var(--sv-muted)" }}>By downloaded content</p>
                  </div>
                  <span className="text-sm font-semibold text-white">5.4 GB / 32 GB</span>
                </div>
                <div className="w-full h-2 rounded-full" style={{ background: "rgba(255,255,255,0.08)" }}>
                  <div className="h-full rounded-full" style={{ width: "17%", background: "linear-gradient(to right, var(--sv-teal), var(--sv-neon))" }} />
                </div>
              </div>
            </SettingsSection>

            <SettingsSection title="Notifications" icon="Bell">
              <SettingsToggle label="Push Notifications" description="New releases & recommendations" value={notifications} onChange={setNotifications} />
              <SettingsToggle label="Email Newsletter" description="Weekly picks curated for you" value={false} onChange={() => {}} />
            </SettingsSection>

            <SettingsSection title="Account" icon="User">
              <button className="w-full flex items-center justify-between py-3" style={{ borderBottom: "1px solid var(--sv-card-border)" }}>
                <div>
                  <p className="font-semibold text-white text-sm">Change Password</p>
                  <p className="text-xs mt-0.5" style={{ color: "var(--sv-muted)" }}>Update your security credentials</p>
                </div>
                <Icon name="ChevronRight" size={16} style={{ color: "var(--sv-muted)" }} />
              </button>
              <button className="w-full flex items-center justify-between py-3">
                <div>
                  <p className="font-semibold text-sm" style={{ color: "var(--sv-orange)" }}>Sign Out</p>
                  <p className="text-xs mt-0.5" style={{ color: "var(--sv-muted)" }}>Sign out of all devices</p>
                </div>
                <Icon name="LogOut" size={16} style={{ color: "var(--sv-orange)" }} />
              </button>
            </SettingsSection>
          </div>
        )}
      </div>
    </div>
  );
}

function MovieCard({ movie, onPlay, onWatchlist, onDownload, inWatchlist, downloaded }: {
  movie: typeof MOVIES[0];
  onPlay: (m: typeof MOVIES[0]) => void;
  onWatchlist: (id: number) => void;
  onDownload: (id: number) => void;
  inWatchlist: boolean;
  downloaded: boolean;
}) {
  return (
    <div className="movie-card rounded-xl overflow-hidden cursor-pointer group" style={{ background: "var(--sv-surface)" }}>
      <div className="relative" style={{ aspectRatio: "16/10" }}>
        <img src={movie.img} alt={movie.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center" style={{ background: "rgba(8,11,20,0.7)" }}>
          <button
            onClick={() => onPlay(movie)}
            className="w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110"
            style={{ background: "var(--sv-neon)" }}
          >
            <Icon name="Play" size={20} style={{ color: "#080b14" }} />
          </button>
        </div>
        {downloaded && (
          <div className="absolute top-2 left-2">
            <span className="download-badge">Offline</span>
          </div>
        )}
        <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={e => { e.stopPropagation(); onWatchlist(movie.id); }}
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:scale-110"
            style={{ background: "rgba(8,11,20,0.8)", color: inWatchlist ? "var(--sv-neon)" : "white", backdropFilter: "blur(8px)" }}
          >
            <Icon name={inWatchlist ? "BookmarkCheck" : "Bookmark"} size={14} />
          </button>
          <button
            onClick={e => { e.stopPropagation(); onDownload(movie.id); }}
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:scale-110"
            style={{ background: "rgba(8,11,20,0.8)", color: downloaded ? "var(--sv-teal)" : "white", backdropFilter: "blur(8px)" }}
          >
            <Icon name={downloaded ? "CheckCircle" : "Download"} size={14} />
          </button>
        </div>
        <div className="absolute bottom-2 right-2 flex items-center gap-1 px-2 py-0.5 rounded-lg" style={{ background: "rgba(8,11,20,0.8)", backdropFilter: "blur(8px)" }}>
          <Icon name="Star" size={11} style={{ color: "var(--sv-neon)" }} />
          <span className="text-xs font-bold text-white">{movie.rating}</span>
        </div>
      </div>
      <div className="p-3">
        <p className="font-syne font-semibold text-sm text-white truncate">{movie.title}</p>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-xs" style={{ color: "var(--sv-muted)" }}>{movie.year}</span>
          <span className="w-0.5 h-0.5 rounded-full" style={{ background: "var(--sv-muted)" }} />
          <span className="text-xs" style={{ color: "var(--sv-muted)" }}>{movie.duration}</span>
          <span className="ml-auto text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(255,255,255,0.05)", color: "var(--sv-muted)" }}>{movie.genre}</span>
        </div>
      </div>
    </div>
  );
}

function SettingsSection({ title, icon, children }: { title: string; icon: string; children: React.ReactNode }) {
  return (
    <div className="mb-6 rounded-xl overflow-hidden" style={{ background: "var(--sv-surface)", border: "1px solid var(--sv-card-border)" }}>
      <div className="flex items-center gap-3 px-5 py-4" style={{ borderBottom: "1px solid var(--sv-card-border)" }}>
        <Icon name={icon} size={16} style={{ color: "var(--sv-neon)" }} />
        <h3 className="font-syne font-bold text-white">{title}</h3>
      </div>
      <div className="px-5">{children}</div>
    </div>
  );
}

function SettingsToggle({ label, description, value, onChange }: { label: string; description: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between py-3" style={{ borderBottom: "1px solid var(--sv-card-border)" }}>
      <div>
        <p className="font-semibold text-white text-sm">{label}</p>
        <p className="text-xs mt-0.5" style={{ color: "var(--sv-muted)" }}>{description}</p>
      </div>
      <button
        onClick={() => onChange(!value)}
        className="relative w-11 h-6 rounded-full transition-all duration-300"
        style={{ background: value ? "var(--sv-neon)" : "rgba(255,255,255,0.1)" }}
      >
        <span
          className="absolute top-0.5 w-5 h-5 rounded-full transition-all duration-300"
          style={{ background: value ? "#080b14" : "rgba(255,255,255,0.4)", left: value ? "calc(100% - 22px)" : "2px" }}
        />
      </button>
    </div>
  );
}

function SettingsSelect({ label, description, value, options, onChange }: { label: string; description: string; value: string; options: string[]; onChange: (v: string) => void }) {
  return (
    <div className="flex items-center justify-between py-3" style={{ borderBottom: "1px solid var(--sv-card-border)" }}>
      <div>
        <p className="font-semibold text-white text-sm">{label}</p>
        <p className="text-xs mt-0.5" style={{ color: "var(--sv-muted)" }}>{description}</p>
      </div>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className="px-3 py-1.5 rounded-lg text-sm outline-none cursor-pointer"
        style={{ background: "var(--sv-surface2)", color: "var(--sv-text)", border: "1px solid var(--sv-card-border)", fontFamily: "'DM Sans', sans-serif" }}
      >
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}
