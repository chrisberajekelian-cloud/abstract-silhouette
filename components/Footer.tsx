export default function Footer() {
  return (
    <footer className="rule mt-16 mx-auto max-w-6xl w-full px-6 py-10 flex flex-col md:flex-row justify-between gap-4 font-mono text-[11px] uppercase tracking-widest text-slate">
      <span>© {new Date().getFullYear()} Abstract Silhouette</span>
      <span>Printed on demand — shipped from the U.S.</span>
    </footer>
  );
}
