"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut, LayoutDashboard, Receipt } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function PortalNav() {
  const pathname = usePathname();

  const navLinks = [
    { name: "Dashboard", href: "/portal/dashboard", icon: LayoutDashboard },
    { name: "Fees Details", href: "/portal/fees", icon: Receipt },
  ];

  return (
    <header className="sticky top-0 w-full z-40 bg-white border-b border-border shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo Area */}
        <Link href="/portal/dashboard" className="flex items-center gap-3">
          <Image 
            src="/logo.svg" 
            alt="EduPro Logo" 
            width={32} 
            height={38} 
            className="w-auto h-8 object-contain"
          />
          <div className="hidden md:flex flex-col">
            <span className="font-serif font-bold text-sm leading-tight text-primary">
              EduPro Portal
            </span>
          </div>
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-1 md:gap-4">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            const Icon = link.icon;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-foreground/70 hover:bg-muted hover:text-foreground"
                )}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{link.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 md:gap-4">
          <Link href="/" className="hidden sm:block text-sm text-muted-foreground hover:text-primary transition-colors">
            Main Site
          </Link>
          <div className="w-px h-4 bg-border hidden sm:block"></div>
          <Link href="/portal">
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-red-600 hover:bg-red-50">
              <LogOut className="w-4 h-4 sm:mr-2" />
              <span className="hidden sm:inline">Log Out</span>
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
