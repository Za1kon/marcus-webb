export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <a href="#" className="font-[family-name:var(--font-jakarta)] font-extrabold text-lg tracking-tight text-white">
          Marcus<span className="text-[#f97316]">.</span>
        </a>
        <p className="font-[family-name:var(--font-dm)] text-sm text-gray-500 text-center">
          © 2026 Marcus Webb. All rights reserved.
        </p>
        <div className="flex items-center gap-5">
          {["LinkedIn", "Twitter", "Instagram"].map((p) => (
            <a key={p} href="#" className="font-[family-name:var(--font-dm)] text-sm text-gray-500 hover:text-white transition-colors duration-200">
              {p}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
