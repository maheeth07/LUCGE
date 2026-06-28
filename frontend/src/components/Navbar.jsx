export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-6 border-b border-white bg-black sticky top-0 z-50">
      <div className="flex items-center gap-3 font-bold text-xl tracking-tight">
        <span className="font-mono bg-white text-black px-2.5 py-1 rounded-lg text-sm">{"<>"}</span>
        <span className="text-white">LUCGE- Let Ur Code Get Executed</span>
      </div>
      <div className="hidden md:flex items-center gap-8 text-sm font-medium">
        <a href="#docs" className="text-white hover:underline transition-colors">Documentation</a>
        <a href="#generate" className="text-white hover:underline transition-colors">Generate API Key</a>
        <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-white hover:underline transition-colors">GitHub</a>
      </div>
    </nav>
  )
}
