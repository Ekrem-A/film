import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center bg-ink px-6 text-center text-white">
      <div>
        <p className="bg-gradient-to-r from-sky-400 to-cyan-200 bg-clip-text text-7xl font-extrabold text-transparent">404</p>
        <h1 className="mt-3 text-2xl font-bold">Aradığınız sayfa bulunamadı</h1>
        <Link href="/" className="btn btn-primary mt-7">Ana sayfaya dön</Link>
      </div>
    </main>
  );
}
