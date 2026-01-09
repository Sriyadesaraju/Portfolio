"use client";

import "@/styles/Navbar.css";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

function Navbar() {
  const pathname = usePathname();
  const [localTime, setLocalTime] = useState("");

  useEffect(() => {
    function updateLocalTime() {
      const now = new Date();
      const days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
      const day = days[now.getDay()];
      const hours = now.getHours();
      const minutes = now.getMinutes();
      const ampm = hours >= 12 ? "PM" : "AM";
      const displayHours = hours % 12 || 12;
      const displayMinutes = minutes.toString().padStart(2, "0");
      
      setLocalTime(`${day} ${displayHours}:${displayMinutes}${ampm}`);
    }

    updateLocalTime();
    const intervalId = setInterval(updateLocalTime, 60000);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link href="/work" className={pathname === "/work" ? "active" : ""}>
          WORK
        </Link>
        <Link href="/about" className={pathname === "/about" ? "active" : ""}>
          ABOUT
        </Link>
        <Link href="/contact" className={pathname === "/contact" ? "active" : ""}>
          HELLO
        </Link>
      </div>
      <div className="navbar-center">
        <Link href="/">
          <div className="back-home">
            <span>BACK</span>
            <span>HOME</span>
          </div>
        </Link>
      </div>
      <div className="navbar-right">
        <span className="local-time">LOCAL TIME: {localTime || "MON 05:13AM"}</span>
      </div>
    </nav>
  );
}

export default Navbar;

