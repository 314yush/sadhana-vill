const INSTAGRAM_URL = "https://www.instagram.com/17841406067693286/";
const YPS_URL = "https://yeralaproject.in/directory/";

export default function Footer() {
  return (
    <footer className="border-t border-terracotta-light/30 bg-terracotta-pale/40">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
          <p className="font-heading text-lg font-semibold text-charcoal">
            Sadhana Village
          </p>
          <div className="flex items-center gap-6">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-charcoal-muted transition-colors hover:text-forest"
              aria-label="Follow on Instagram"
            >
              Instagram
            </a>
            <a
              href={YPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-charcoal-muted transition-colors hover:text-forest"
            >
              An YPS Organization
            </a>
          </div>
        </div>
        <p className="mt-6 text-center text-sm text-charcoal-muted">
          © {new Date().getFullYear()} Sadhana Village. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
