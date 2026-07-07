"use client";

export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted">
          &copy; {new Date().getFullYear()} Daksh Verma. All rights reserved.
        </p>
        <a
          href="#hero"
          className="text-sm text-muted hover:text-accent transition-colors"
        >
          Back to top
        </a>
      </div>
    </footer>
  );
}
