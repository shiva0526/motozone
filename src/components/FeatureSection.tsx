"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { ShieldCheck, Lock, Star } from "lucide-react";

const features = [
    {
        icon: <ShieldCheck size={32} className="text-blue-500 mb-4" />,
        title: "Verified Bikes",
        description: "Every bike goes through a rigorous 150-point professional inspection before being listed.",
    },
    {
        icon: <Lock size={32} className="text-blue-500 mb-4" />,
        title: "Secure Transactions",
        description: "Safe payment processing and verified ownership transfer for complete peace of mind.",
    },
    {
        icon: <Star size={32} className="text-blue-500 mb-4" />,
        title: "Premium Selection",
        description: "Handpicked high-performance motorcycles from top-tier brands worldwide.",
    }
];

export default function FeatureSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        if (!sectionRef.current) return;

        gsap.fromTo(
            cardsRef.current,
            {
                y: 100,
                opacity: 0,
            },
            {
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 70%",
                }
            }
        );

        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);

    return (
        <section ref={sectionRef} id="about" className="py-32 px-8 md:px-24 bg-[#020610] relative z-20">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">Why MotoXR</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        We redefine the motorcycle resale experience with uncompromising quality standards and absolute transparency.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            ref={el => { cardsRef.current[index] = el; }}
                            className="bg-[#071428] rounded-2xl p-10 border border-white/5 hover:border-blue-500/30 transition-all duration-500 group hover:-translate-y-2 hover:shadow-[0_10px_40px_rgba(59,130,246,0.1)] cursor-default"
                        >
                            <div className="bg-black/40 w-16 h-16 rounded-xl flex items-center justify-center mb-8 border border-white/5 group-hover:scale-110 transition-transform duration-500">
                                {feature.icon}
                            </div>
                            <h3 className="text-2xl font-semibold text-white mb-4">{feature.title}</h3>
                            <p className="text-gray-400 leading-relaxed font-medium">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
