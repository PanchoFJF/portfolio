import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "./dictionaries";

const GITHUB_URL = "https://github.com/PanchoFJF";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-6 py-10">
      <header className="flex justify-end">
        <Link
          href={dict.nav.switchHref}
          className="rounded-full border border-foreground/20 px-4 py-1.5 text-sm hover:bg-foreground/5"
        >
          {dict.nav.switchLabel}
        </Link>
      </header>

      <main className="flex flex-1 flex-col justify-center gap-10 py-16">
        <section className="flex flex-col gap-4">
          <span className="w-fit rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-900">
            {dict.status.badge}
          </span>
          <p className="text-lg text-foreground/70">{dict.hero.greeting}</p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            {dict.hero.name}
          </h1>
          <p className="text-lg font-medium">{dict.hero.role}</p>
          <p className="max-w-2xl leading-7 text-foreground/80">{dict.hero.intro}</p>
          <p className="max-w-2xl leading-7 text-foreground/60">{dict.status.text}</p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-foreground/60">
            {dict.skills.title}
          </h2>
          <ul className="flex flex-wrap gap-2">
            {dict.skills.items.map((skill) => (
              <li
                key={skill}
                className="rounded-md border border-foreground/15 px-3 py-1 font-mono text-sm"
              >
                {skill}
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-foreground/60">
            {dict.contact.title}
          </h2>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit underline underline-offset-4 hover:text-foreground/70"
          >
            {dict.contact.github}: PanchoFJF
          </a>
        </section>
      </main>

      <footer className="text-sm text-foreground/50">{dict.footer}</footer>
    </div>
  );
}
