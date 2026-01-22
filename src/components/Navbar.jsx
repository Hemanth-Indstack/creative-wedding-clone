import React from "react";

export default function Navbar() {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <header className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur z-50">
      <nav className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        <h1 className="font-semibold tracking-wide">Wedding Studio</h1>
        <ul className="hidden md:flex gap-8 text-sm">
          {["home", "story", "process", "planning", "destinations"].map(i => (
            <li
              key={i}
              onClick={() => scrollTo(i)}
              className="cursor-pointer hover:text-rose transition"
            >
              {i.charAt(0).toUpperCase() + i.slice(1)}
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
