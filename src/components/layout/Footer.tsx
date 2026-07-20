import { contact } from "@/data/content";

export function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-6 text-center">
        <p className="text-sm font-semibold">Jake Sells</p>
        <p className="text-sm text-muted">
          Building Better Systems for Businesses and People
        </p>
        <p className="mt-4 text-xs text-muted">
          <a href={`mailto:${contact.email}`} className="hover:text-foreground">
            {contact.email}
          </a>
          <span className="mx-2">·</span>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground"
          >
            LinkedIn
          </a>
        </p>
      </div>
    </footer>
  );
}
