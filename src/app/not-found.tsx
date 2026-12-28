import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-x flex min-h-[80svh] flex-col justify-center bg-black pt-28 pb-16">
      <h1 className="type-title">Page not found</h1>
      <Link href="/" className="btn mt-8 self-start">Go to the homepage</Link>
    </section>
  );
}
