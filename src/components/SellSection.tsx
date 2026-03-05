import { MoveUpRight } from "lucide-react";

export default function SellSection() {
    return (
        <section id="sell" className="relative py-40 px-8 bg-[#020610] overflow-hidden">
            {/* Background Image & Overlay */}
            <div
                className="absolute inset-0 z-0 opacity-20 bg-cover bg-center"
                style={{ backgroundImage: "url('/showroom.jpg')" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#020610] via-transparent to-[#020610] z-10" />

            <div className="relative z-20 max-w-4xl mx-auto text-center">
                <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-8 border-b border-white/10 pb-8 uppercase">
                    Sell Your Bike <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-500">Easily</span>
                </h2>
                <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto font-medium leading-relaxed">
                    Get the best value for your high-performance motorcycle with our verified resale platform. We handle the paperwork, inspection, and secure transfer.
                </p>

                <button className="group relative inline-flex items-center justify-center px-10 py-5 font-bold text-white transition-all duration-300 bg-blue-600 rounded-full hover:bg-blue-500 hover:shadow-[0_0_40px_rgba(59,130,246,0.4)]">
                    <span className="mr-3 text-lg">List Your Bike</span>
                    <MoveUpRight size={22} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </button>
            </div>
        </section>
    );
}
