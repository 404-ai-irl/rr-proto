import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 flex items-center justify-center p-8">
      <div className="max-w-4xl mx-auto text-center text-white">
        <h1 className="text-5xl md:text-7xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500">
          RIGHTEOUS REPETITIONS
        </h1>
        <p className="text-xl md:text-2xl mb-12 text-blue-100">
          Choose a version to explore
        </p>
        
        <div className="grid md:grid-cols-3 gap-8">
          <Link 
            href="/v1" 
            className="group bg-black/30 backdrop-blur-sm border border-amber-600/50 rounded-lg p-8 hover:bg-amber-600/20 transition-all duration-300 hover:scale-105"
          >
            <h2 className="text-2xl font-bold mb-4 text-amber-400 group-hover:text-amber-300">
              Version 1
            </h2>
            <p className="text-blue-100 group-hover:text-white">
              Original black theme with gradient text and grunge textures
            </p>
          </Link>
          
          <Link 
            href="/v2" 
            className="group bg-black/30 backdrop-blur-sm border border-amber-600/50 rounded-lg p-8 hover:bg-amber-600/20 transition-all duration-300 hover:scale-105"
          >
            <h2 className="text-2xl font-bold mb-4 text-amber-400 group-hover:text-amber-300">
              Version 2
            </h2>
            <p className="text-blue-100 group-hover:text-white">
              Hero banner background with red gradient and enhanced styling
            </p>
          </Link>
          
          <Link 
            href="/v3" 
            className="group bg-black/30 backdrop-blur-sm border border-amber-600/50 rounded-lg p-8 hover:bg-amber-600/20 transition-all duration-300 hover:scale-105"
          >
            <h2 className="text-2xl font-bold mb-4 text-amber-400 group-hover:text-amber-300">
              Version 3
            </h2>
            <p className="text-blue-100 group-hover:text-white">
              Blue gradient theme with faith iconography and refined typography
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}
