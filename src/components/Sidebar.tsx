import Link from "next/link";

const mainMenu = [
  { label: "My Tracks", href: "/tracks" },
  { label: "Submit to Labels", href: "/submit" },
  { label: "Contests", href: "/contests" },
  { label: "Watchlists", href: "/watchlists" },
];

const community = [
  { label: "Artist Activity", href: "/activity" },
  { label: "Artist Network", href: "/network" },
  { label: "Refer a Friend", href: "/refer" },
];

const account = [
  { label: "My Profile", href: "/profile" },
  { label: "Messages", href: "/messages" },
  { label: "Notifications", href: "/notifications" },
  { label: "Settings", href: "/settings" },
];

function NavGroup({ title, items }: { title?: string; items: { label: string; href: string }[] }) {
  return (
    <div className="mb-6">
      {title && (
        <p className="mb-2 px-4 text-xs font-bold uppercase tracking-wide text-muted">
          {title}
        </p>
      )}
      <ul>
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="block rounded px-4 py-2 text-sm font-bold text-foreground hover:bg-surface"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Sidebar() {
  return (
    <aside className="flex w-56 shrink-0 flex-col justify-between border-r border-border bg-background px-2 py-6">
      <div>
        <Link href="/" className="mb-8 block px-4 font-heading text-xl font-bold">
          Label<span className="text-accent">Radar</span>
        </Link>
        <NavGroup title="Main Menu" items={mainMenu} />
        <NavGroup title="Artist Community" items={community} />
        <NavGroup title="Your Account" items={account} />
      </div>
      <div className="px-4 text-xs text-muted">
        <p>Logout · About · Terms · Privacy</p>
        <p className="mt-1">© {new Date().getFullYear()} LabelRadar Inc.</p>
      </div>
    </aside>
  );
}
