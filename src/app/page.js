"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const Home = () => {
  return (
    <main className="min-h-screen w-full bg-zinc-950 text-zinc-200 flex items-center justify-center p-8 font-general">
      <section className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* LEFT: Text Content */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <h1 className="text-4xl font-bold leading-tight font-heading">
            <span className="hidden md:inline">Δ Welcome to </span>
            <span className="md:hidden">Welcome to </span>
            <span className="text-emerald-400">Delta</span>
          </h1>

          <p className="text-lg text-stone-300 font-raju">
            Hi! I’m a full-stack developer who builds fast, modern, and elegant
            web experiences.
          </p>
          <p className="text-stone-300 font-cin -mt-2">
            This website is one of my solo projects — fully designed, developed,
            and deployed by me. I can build yours too.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href="/projects"
              className="px-4 py-2 rounded-xl bg-emerald-500 text-zinc-950 hover:bg-emerald-400 font-medium transition"
            >
              View Projects
            </Link>
            <Link
              href="/contact"
              className="px-4 py-2 rounded-xl border border-zinc-700 hover:bg-zinc-800 transition font-medium"
            >
              Contact Me
            </Link>
          </div>
        </motion.header>

        {/* RIGHT: Image + Links */}
        <div className="flex flex-col items-center gap-6">
          <Image
            src="/we.jpg"
            alt="Picture of the Developer"
            width={300}
            height={300}
            priority
            className="rounded-2xl shadow-lg border border-emerald-500/20"
          />

          <nav className="text-center">
            <h3 className="text-xl font-semibold mb-2 font-audio">
              For more information, visit:
            </h3>
            <ul className="flex flex-wrap justify-center gap-4 text-sm text-zinc-400">
              {["About", "Blog", "Services", "FAQ", "Pricing", "Social"].map(
                (item) => (
                  <li key={item}>
                    <Link
                      href={`/${item.toLowerCase()}`}
                      className="hover:text-zinc-100"
                    >
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </nav>
        </div>
      </section>
    </main>
  );
};

export default Home;
