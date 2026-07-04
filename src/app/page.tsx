const tracks = [
  { title: "Free your Mind", artist: "Naial", genre: "Indie Dance · Dark Disco" },
  { title: "JIK", artist: "Naial", genre: "Indie Dance" },
  { title: "Emotional Damage", artist: "Naial", genre: "Techno · Peak Time" },
  { title: "Lambo", artist: "Naial", genre: "Indie Dance" },
  { title: "Predictable Error", artist: "Naial", genre: "Indie Dance" },
  { title: "Back", artist: "Naial", genre: "Melodic House · Melodic Techno" },
];

export default function Home() {
  return (
    <div className="p-8">
      <h1 className="font-heading text-3xl font-bold">My Tracks</h1>
      <p className="mt-2 text-muted">Tracks you&apos;ve submitted to labels and contests.</p>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <button className="flex min-h-[96px] flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-border text-muted hover:border-accent hover:text-accent">
          <span className="text-2xl leading-none">+</span>
          <span className="text-sm font-bold">Add New Track</span>
        </button>

        {tracks.map((track) => (
          <div
            key={track.title}
            className="flex items-center gap-4 rounded-lg bg-surface p-4"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded bg-accent/20 text-accent">
              ▶
            </div>
            <div>
              <p className="font-bold">{track.title}</p>
              <p className="text-sm text-muted">{track.artist}</p>
              <p className="text-xs text-muted">{track.genre}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
