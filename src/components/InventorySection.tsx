"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

const BIKES = [
    {
        id: 1,
        name: "Yamaha YZF-R1M",
        year: "2023",
        mileage: "1,200 km",
        price: "₹18,50,000",
        image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=800",
    },
    {
        id: 2,
        name: "Ducati Panigale V4 S",
        year: "2022",
        mileage: "4,500 km",
        price: "₹25,80,000",
        image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&q=80&w=800",
    },
    {
        id: 3,
        name: "BMW S 1000 RR",
        year: "2023",
        mileage: "2,800 km",
        price: "₹20,10,000",
        image: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&q=80&w=800",
    },
    {
        id: 4,
        name: "Kawasaki Ninja ZX-10R",
        year: "2024",
        mileage: "800 km",
        price: "₹17,40,000",
        image: "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?auto=format&fit=crop&q=80&w=800",
    }
];

export default function InventorySection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        if (!containerRef.current) return;

        gsap.fromTo(
            cardsRef.current,
            {
                y: 80,
                opacity: 0,
                scale: 0.95,
            },
            {
                y: 0,
                opacity: 1,
                scale: 1,
                duration: 0.8,
                stagger: 0.15,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 75%",
                }
            }
        );

        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);

    return (
        <section id="inventory" className="py-32 px-8 md:px-24 bg-black" ref={containerRef}>
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">Featured Inventory</h2>
                        <p className="text-gray-400 text-lg">Our top picks of the month.</p>
                    </div>
                    <button className="flex items-center gap-2 text-blue-500 font-semibold hover:text-blue-400 transition-colors group">
                        View All Inventory <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {BIKES.map((bike, index) => (
                        <div
                            key={bike.id}
                            ref={el => { cardsRef.current[index] = el; }}
                            className="group bg-[#071428] rounded-2xl overflow-hidden border border-white/5 hover:border-blue-500/50 transition-all duration-500 hover:shadow-[0_20px_40px_rgba(0,0,0,0.6)] cursor-pointer hover:-translate-y-2 flex flex-col"
                        >
                            <div className="relative h-64 overflow-hidden">
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
                                {/* Fallback styling for images loading from unsplash */}
                                <img
                                    src={bike.image}
                                    alt={bike.name}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
                                />
                            </div>
                            <div className="p-8 flex flex-col flex-grow">
                                <h3 className="text-2xl font-bold text-white mb-2">{bike.name}</h3>
                                <div className="text-sm font-medium text-gray-400 mb-6 flex items-center gap-2">
                                    <span>{bike.year}</span>
                                    <span className="w-1 h-1 rounded-full bg-gray-600" />
                                    <span>{bike.mileage}</span>
                                </div>

                                <div className="mt-auto pt-6 border-t border-white/10 flex justify-between items-center">
                                    <span className="text-xl font-bold text-white">{bike.price}</span>
                                    <span className="text-blue-500 group-hover:scale-110 transition-transform"><ArrowRight size={24} /></span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
