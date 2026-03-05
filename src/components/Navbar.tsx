import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 py-6 px-12 flex justify-between items-center transition-all duration-300 bg-transparent backdrop-blur-sm border-b border-white/5">
            <div className="text-2xl font-bold tracking-tighter text-white">
                Moto<span className="text-blue-500">XR</span>
            </div>
            <div className="hidden md:flex gap-8 text-sm font-medium text-gray-300">
                <Link href="#models" className="hover:text-white transition-colors">Models</Link>
                <Link href="#inventory" className="hover:text-white transition-colors">Inventory</Link>
                <Link href="#sell" className="hover:text-white transition-colors">Sell Bike</Link>
                <Link href="#about" className="hover:text-white transition-colors">About</Link>
            </div>
        </nav>
    );
}
