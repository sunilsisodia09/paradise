
"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

import { navigation } from "@/data/navigation";
import "./Navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const closeMenu = () => setOpen(false);

  return (
    <header className="navbar">
      <div className="nav-inner container">

        {/* LOGO LEFT */}
        <Link href="/" className="brand" onClick={closeMenu}>
          <Image
            src="/images/logo/logo.png"
            alt="Travel Paradise Online"
            width={300}
            height={105}
            priority
            className="brand-logo"
          />
        </Link>

        {/* DESKTOP MENU */}
        <nav className="nav-links">
          {navigation.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link ${active ? "active" : ""}`}
              >
                {item.label}
                <span className="nav-underline" />
              </Link>
            );
          })}
        </nav>

        {/* CTA */}
        <Link href="/booking" className="nav-cta">
          Plan a Trip
          <span><ArrowUpRight size={17} /></span>
        </Link>

        {/* MOBILE BUTTON */}
        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          <AnimatePresence mode="wait">
            {open ? (
              <motion.span
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
              >
                <X size={25} />
              </motion.span>
            ) : (
              <motion.span
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
              >
                <Menu size={25} />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <nav className="mobile-nav-links">
              {navigation.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    className={`mobile-nav-link ${
                      pathname === item.href ? "active" : ""
                    }`}
                  >
                    {item.label}
                    <ArrowUpRight size={17} />
                  </Link>
                </motion.div>
              ))}

              <Link
                href="/booking"
                className="mobile-cta"
                onClick={closeMenu}
              >
                Plan Your Trip <ArrowUpRight size={18} />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
