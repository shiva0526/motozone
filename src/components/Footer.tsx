import Link from "next/link";
import { Twitter, Instagram, Youtube, Mail } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-[#040a14] text-gray-400 py-16 px-8 md:px-24 border-t border-white/5">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center md:items-start gap-12">
                <div className="flex flex-col items-center md:items-start gap-4">
                    <div className="text-3xl font-bold tracking-tighter text-white">
                        Moto<span className="text-blue-500">XR</span>
                    </div>
                    <p className="max-w-sm text-center md:text-left text-sm">
                        The world&apos;s most premium motorcycle resale marketplace. Ride the future today.
                    </p>
                </div>

                <div className="flex flex-col md:flex-row gap-12 md:gap-24 text-sm text-center md:text-left">
                    <div className="flex flex-col gap-4">
                        <h4 className="text-white font-semibold">Platform</h4>
                        <Link href="#models" className="hover:text-white transition-colors">Models</Link>
                        <Link href="#inventory" className="hover:text-white transition-colors">Inventory</Link>
                        <Link href="#sell" className="hover:text-white transition-colors">Sell Bike</Link>
                    </div>
                    <div className="flex flex-col gap-4">
                        <h4 className="text-white font-semibold">Company</h4>
                        <Link href="#about" className="hover:text-white transition-colors">About Us</Link>
                        <Link href="#contact" className="hover:text-white transition-colors">Contact</Link>
                        <Link href="#privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                    </div>
                </div>

                <div className="flex gap-6">
                    <a href="#" className="hover:text-white transition-colors"><Twitter size={20} /></a>
                    <a href="#" className="hover:text-white transition-colors"><Instagram size={20} /></a>
                    <a href="#" className="hover:text-white transition-colors"><Youtube size={20} /></a>
                    <a href="mailto:contact@motoxr.com" className="hover:text-white transition-colors"><Mail size={20} /></a>
                </div>
            </div>
            <div className="mt-16 pt-8 border-t border-white/5 text-center text-xs text-gray-600">
                &copy; {new Date().getFullYear()} MotoXR. All rights reserved.
            </div>
        </footer>
    );
}
