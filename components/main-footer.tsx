export default async function FooterBar() {
  return (
    <footer className="sticky bottom-0 backdrop-blur-md bg-teal-500/70 border-t border-slate-800/50 shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <span className="text-xl font-bold">Blue Iris</span>
          <span className="text-sm opacity-80">© 2025 Blue Iris</span>
        </div>
      </div>
    </footer>
  );
}
