export default async function HeaderBar() {
  return (
    <nav className="sticky top-0 backdrop-blur-md bg-teal-500/70 border-b border-slate-800/50 shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <span className="text-xl font-bold">Blue Iris</span>
        </div>
      </div>
    </nav>
  );
}
