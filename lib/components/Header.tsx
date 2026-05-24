export default function Header() {
  return (
    <header className="text-center mb-6">
      <div className="inline-flex items-center gap-2">
        <svg
          className="w-8 h-8 text-cyan-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 6v6m0 0v6m0-6h6m-6 0H6"
          />
        </svg>
        <h1 className="text-2xl font-bold text-cyan-300">
          Spatial Anchor Debugger
        </h1>
      </div>
      <p className="mt-1 text-sm text-slate-400 max-w-xl mx-auto">
        Visualize and adjust spatial anchors, plane normals, and depth calibration
        for your AR point cloud snapshots. Eliminate alignment guesswork.
      </p>
    </header>
  );
}
