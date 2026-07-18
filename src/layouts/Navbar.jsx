import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Github, Cloud } from "lucide-react";
import { motion } from "framer-motion";

import navigation from "../constants/Navigation";
import Container from "../ui/Container";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/50 bg-slate-950/80 backdrop-blur-xl">
      <Container>
        <div className="flex h-16 items-center justify-between">

          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2"
          >
            <Cloud className="h-7 w-7 text-blue-500" />

            <span className="text-lg font-bold">
              CloudDeploy
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `transition ${
                    isActive
                      ? "text-blue-500"
                      : "text-slate-300 hover:text-white"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>

          {/* Right Side */}
          <div className="hidden md:flex items-center gap-4">

            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium transition hover:bg-blue-700"
            >
              <Github size={18} />
              GitHub
            </a>

          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden"
          >
            {open ? <X /> : <Menu />}
          </button>

        </div>

        {/* Mobile Menu */}
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            className="pb-5 md:hidden"
          >
            <div className="flex flex-col gap-4">

              {navigation.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    isActive
                      ? "text-blue-500"
                      : "text-slate-300"
                  }
                >
                  {item.name}
                </NavLink>
              ))}

              <a
                href="https://github.com/yourusername"
                target="_blank"
                rel="noreferrer"
                className="mt-2 rounded-xl bg-blue-600 px-4 py-3 text-center"
              >
                GitHub
              </a>

            </div>
          </motion.div>
        )}

      </Container>
    </header>
  );
}