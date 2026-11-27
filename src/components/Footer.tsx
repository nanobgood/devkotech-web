import type { Dictionary } from "@/lib/i18n/dictionaries";

export function Footer({ dict }: { dict: Dictionary }) {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-lg font-bold text-white">
            DevKo<span className="text-electric-bright">Tech</span>
          </p>
          <p className="text-sm text-mist">{dict.footer.tagline}</p>
        </div>
        <p className="text-sm text-mist">
          © {year} DevKoTech. {dict.footer.rights}
        </p>
      </div>
    </footer>
  );
}
