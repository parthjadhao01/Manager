"use client";

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Button } from "@/components/ui/button";
import { GalleryVerticalEnd } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [hasToken, setHasToken] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      setHasToken(true);

      // if visiting login or signup, redirect to /dashbord
      if (
        window.location.pathname === "/login" ||
        window.location.pathname === "/signup"
      ) {
        router.replace("/dashbord");
      }
    } else {
      setHasToken(false);
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setHasToken(false);
    router.push("/login");
  };

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="flex justify-between items-center px-5">
          <a href="#" className="flex items-center justify-center">
            <GalleryVerticalEnd className="size-6" />
            <span className="mx-2 font-medium">Manager.</span>
          </a>

          <div>
            {!hasToken ? (
              <>
                <Button className="w-20 m-1">
                  <Link href="/login">Login</Link>
                </Button>
                <Button className="w-20 m-1">
                  <Link href="/signup">Sign Up</Link>
                </Button>
              </>
            ) : (
              <Button
                variant="destructive"
                className="w-24 m-1"
                onClick={handleLogout}
              >
                Logout
              </Button>
            )}
          </div>
        </div>
        {children}
      </body>
    </html>
  );
}
