import { motion } from 'motion/react';

export default function Footer() {
  return (
    <footer className="bg-black text-white py-12 border-t border-white/20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <span className="font-display font-bold text-3xl uppercase tracking-tight">
            Akash<span className="text-accent">.</span>
          </span>
        </div>

        <p className="text-zinc-400 text-sm font-sans uppercase tracking-widest text-center md:text-left">
          &copy; {new Date().getFullYear()} AKASH. ALL RIGHTS RESERVED.
        </p>

        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 text-sm font-sans font-bold tracking-widest text-zinc-400">
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=yadavakash34681@gmail.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors lowercase">yadavakash34681@gmail.com</a>
          <div className="flex items-center gap-8 uppercase">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
