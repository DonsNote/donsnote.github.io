import Link from "next/link";

export default function Footer() {
  return (
    <footer
      className="py-8 px-6 text-center text-sm"
      style={{
        borderTop: "1px solid var(--border)",
        color: "var(--text-muted)",
      }}
    >
      <p>
        &copy; {new Date().getFullYear()} DonsNote. Built with{" "}
        <a
          href="https://nextjs.org"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "var(--accent)" }}
        >
          Next.js
        </a>
        . Deployed on{" "}
        <a
          href="https://pages.github.com"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "var(--accent)" }}
        >
          GitHub Pages
        </a>
        .
      </p>
      <p className="mt-2">
        <Link href="/privacy" style={{ color: "var(--text-muted)" }} className="underline">
          개인정보처리방침
        </Link>
        {" · "}
        <Link href="/terms" style={{ color: "var(--text-muted)" }} className="underline">
          이용약관
        </Link>
      </p>
    </footer>
  );
}
