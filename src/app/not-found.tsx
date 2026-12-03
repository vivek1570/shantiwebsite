import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x py-28 text-center">
      <p className="text-6xl" aria-hidden="true">🧭</p>
      <h1 className="mt-6 text-4xl font-semibold">Page not found</h1>
      <p className="mt-3 text-lg text-muted">The page you are looking for has moved or does not exist.</p>
      <Link href="/" className="btn mt-8 bg-brand text-white hover:bg-brand-dark">
        Go to the home page
      </Link>
    </section>
  );
}
