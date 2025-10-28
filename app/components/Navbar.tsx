import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-blue-600">BlogKu</h1>
        <div className="flex items-center gap-4">
          <Link href="/blog">
            <button className="px-6 py-2 text-blue-600 font-semibold hover:text-blue-700">
              Blog
            </button>
          </Link>
          <Link href="/syarat-dan-ketentuan">
            <button className="px-6 py-2 text-blue-600 font-semibold hover:text-blue-700">
              syar              
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
