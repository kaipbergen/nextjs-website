import Link from "next/link";

// Without this file, Next falls back to its generic built-in 404 (just
// "404 | This page could not be found" with no styling or way back to the
// site) rendered inside our header/footer. Every nav, footer, and CTA link
// on this site currently points at a route that doesn't exist yet, so a
// branded page with a way back home is worth having before any of those
// land.
export default function NotFound() {
  return (
    <div className="container mx-auto px-4 py-24 text-center">
      <p className="text-6xl font-bold text-blue-600 mb-4">404</p>
      <h1 className="text-3xl font-bold mb-4 text-black dark:text-white">
        Page not found
      </h1>
      <p className="text-slate-600 dark:text-slate-300 mb-8 max-w-md mx-auto">
        The page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <Link
        href="/"
        className="inline-flex items-center justify-center px-6 py-3 rounded-full text-white bg-blue-600 hover:bg-blue-700 transition-colors"
      >
        Back to homepage
      </Link>
    </div>
  );
}
