import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Sprout } from "lucide-react";

interface NavbarProps {
  heroHeight?: string | number;
  lightAfterVh?: number;
}

export function Navbar({ heroHeight, lightAfterVh }: NavbarProps = {}) {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [isLight, setIsLight] = useState(!lightAfterVh);

  useEffect(() => {
    const checkScroll = () => {
      const vh = window.innerHeight;
      const y = window.scrollY;

      if (heroHeight) {
        setScrolled(y > vh * 0.85);
      } else {
        setScrolled(y > 60);
      }

      if (lightAfterVh) {
        setIsLight(y > (lightAfterVh / 100) * vh);
      }
    };
    window.addEventListener("scroll", checkScroll, { passive: true });
    checkScroll();
    return () => window.removeEventListener("scroll", checkScroll);
  }, [heroHeight, lightAfterVh]);

  if (heroHeight !== undefined && !scrolled) return null;

  const dark = !isLight;

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: dark ? "rgba(0,0,0,0.45)" : "rgba(255,255,255,0.93)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        borderBottom: dark ? "1px solid rgba(255,255,255,0.08)" : "1px solid rgba(0,0,0,0.07)",
        boxShadow: dark ? "none" : "0 1px 12px rgba(0,0,0,0.06)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <div
              className="p-2 rounded-lg transition-colors"
              style={{
                backgroundColor: dark ? "rgba(255,255,255,0.1)" : "rgba(45,106,79,0.1)",
              }}
            >
              <Sprout
                className="h-5 w-5"
                style={{ color: dark ? "#6ee7b7" : "hsl(var(--primary))" }}
              />
            </div>
            <span
              className="font-display font-bold text-xl tracking-tight"
              style={{ color: dark ? "#ffffff" : "hsl(var(--foreground))" }}
            >
              CropLink
            </span>
          </Link>

          <div className="hidden md:flex gap-6">
            {[
              { label: "How it Works", href: "/how-it-works" },
              { label: "For FPOs", href: "/for-fpos" },
              { label: "For Buyers", href: "/for-buyers" },
              { label: "About Us", href: "#" },
            ].map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="text-sm font-medium transition-colors"
                style={{
                  color:
                    location === href
                      ? dark ? "#6ee7b7" : "hsl(var(--primary))"
                      : dark ? "rgba(255,255,255,0.65)" : "hsl(var(--muted-foreground))",
                }}
              >
                {label}
              </Link>
            ))}
          </div>

          <Link href="/input">
            <button
              className="text-sm font-semibold px-4 h-9 rounded-lg transition-all"
              style={{
                backgroundColor: dark ? "rgba(255,255,255,0.12)" : "hsl(var(--primary))",
                color: dark ? "#ffffff" : "#ffffff",
                border: dark ? "1px solid rgba(255,255,255,0.2)" : "none",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = dark
                  ? "rgba(255,255,255,0.2)"
                  : "hsl(150 70% 28%)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = dark
                  ? "rgba(255,255,255,0.12)"
                  : "hsl(var(--primary))";
              }}
            >
              Try Decision Engine
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
