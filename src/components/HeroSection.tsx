"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
    const containerRef = useRef<HTMLElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const canvas = canvasRef.current;
        if (!canvas) return;

        const context = canvas.getContext("2d");
        if (!context) return;

        const frameCount = 183; 
        
        // Assuming you moved the photos directly into public/photo/ based on your last message!
        const currentFrame = (index: number) =>
            `/photo/ezgif-frame-${(index + 1).toString().padStart(3, "0")}.jpg`;

        const images: HTMLImageElement[] = [];
        const sequence = { frame: 0 };
        
        let loadedCount = 0;
        let errorCount = 0;
        let firstFrameRendered = false;

        const render = (index?: number) => {
            const frameIndex = index !== undefined ? Math.round(index) : Math.round(sequence.frame);
            const img = images[frameIndex];

            if (!img || !img.complete || img.naturalWidth === 0) return;

            const hRatio = canvas.width / img.width;
            const vRatio = canvas.height / img.height;
            const ratio = Math.max(hRatio, vRatio);
            const centerShift_x = (canvas.width - img.width * ratio) / 2;
            const centerShift_y = (canvas.height - img.height * ratio) / 2;

            context.clearRect(0, 0, canvas.width, canvas.height);
            context.drawImage(
                img,
                0, 0, img.width, img.height,
                centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
            );
        };

        const resize = () => {
            if (!canvas) return;
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            render();
        };

        window.addEventListener("resize", resize);
        resize();

        const ctx = gsap.context(() => {
            const initScrollSequence = () => {
                gsap.to(sequence, {
                    frame: frameCount - 1,
                    snap: "frame",
                    ease: "none",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top top",
                        end: "+=300%", // This tells GSAP to scroll for 3x the height
                        pin: true,     // This replaces CSS sticky! It pins the section perfectly
                        scrub: 0.5,
                    },
                    onUpdate: () => {
                        requestAnimationFrame(() => render(sequence.frame));
                    }
                });
            };

            const checkAllAttempted = () => {
                if (loadedCount + errorCount === frameCount) {
                    initScrollSequence();
                }
            };

            for (let i = 0; i < frameCount; i++) {
                const img = new Image();
                img.src = currentFrame(i);

                img.onload = () => {
                    loadedCount++;
                    if (!firstFrameRendered) {
                        firstFrameRendered = true;
                        render(i);
                    }
                    checkAllAttempted();
                };

                img.onerror = () => {
                    errorCount++;
                    checkAllAttempted();
                };

                images.push(img);
            }

            // Adjust text fade-out timing to match the new GSAP pin
            gsap.to(contentRef.current, {
                opacity: 0,
                y: -50,
                ease: "power2.in",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: "+=100%", // Text fades out during the first 1/3 of the scroll
                    scrub: true,
                }
            });
        }, containerRef);

        return () => {
            ctx.revert();
            window.removeEventListener("resize", resize);
        };
    }, []);

    return (
        // Replaced h-[300vh] with h-screen. GSAP will magically add the scroll space for us.
        <section ref={containerRef} className="relative w-full h-screen bg-black overflow-hidden">
            
            <canvas 
                ref={canvasRef} 
                className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none z-0" 
            />
            
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20 z-10" />
            
            <div
                ref={contentRef}
                className="absolute inset-0 flex flex-col items-center justify-center z-20 text-center px-4"
            >
                <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-white mb-6 uppercase">
                    Ride the Future
                </h1>
                <p className="text-xl md:text-2xl text-gray-300 font-medium mb-10 max-w-xl">
                    Premium Bikes. Verified Resale.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                    <button className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white rounded-full px-8 py-4 text-lg font-medium transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] group">
                        Browse Bikes <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button className="flex items-center justify-center gap-2 bg-transparent hover:bg-white/5 border border-transparent hover:border-white/10 text-gray-300 hover:text-white rounded-full px-8 py-4 text-lg font-medium transition-all duration-300">
                        Sell Your Bike
                    </button>
                </div>
            </div>
        </section>
    );
}