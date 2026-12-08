import Profile from "@/components/Profile";
import LinkCard from "@/components/LinkCard";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col px-7 py-8 sm:px-6 sm:py-12">
      <div className="flex justify-end">
        <ThemeToggle />
      </div>

      <div className="mt-6">
        <Profile name={profile.name} bio={profile.bio} image={profile.image} />
      </div>

      <ul className="mt-12 flex flex-col gap-4">
        {profile.links.map((link) => (
          <li key={link.id}>
            <LinkCard link={link} />
          </li>
        ))}
      </ul>

      <footer className="mt-auto pt-16 text-center text-xs tracking-wide text-white/50">🌳 링크나무</footer>
    </main>
  );
}
