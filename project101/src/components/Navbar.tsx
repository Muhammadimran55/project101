import Link from "next/link"

export default function Navbar() {
  return (
    <nav className="bg-blue-900 text-white shadow-lg">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <Link href="/" className="text-2xl font-extrabold text-yellow-400 tracking-wide">
          GlobalPolitics
        </Link>
        <div className="space-x-6">
          <Link href="/" className="hover:text-yellow-300">Home</Link>
          <Link href="/issues" className="hover:text-yellow-300">Issues</Link>
          <Link href="/policies" className="hover:text-yellow-300">Policies</Link>
          <Link href="/leaders" className="hover:text-yellow-300">Leaders</Link>
          <Link href="/contact" className="hover:text-yellow-300">Contact</Link>
        </div>
      </div>
    </nav>
  )
}
