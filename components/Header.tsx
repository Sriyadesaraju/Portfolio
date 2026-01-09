"use client";

import "@/styles/Header.css";
import { useEffect, useState } from "react";
import { getLocalTimeIndia } from ".";

function PageHeader() {
  const [localTime, setLocalTime] = useState("");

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

  useEffect(() => {
    updateLocalTime();
    const intervalId = setInterval(updateLocalTime, 60000);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="page-header">
      <div className="header-item">
        <p className="text-m">CSE Student</p>
      </div>
      <div className="header-item">
        <p className="text-m">LOCAL TIME: {localTime}</p>
      </div>
    </div>
  );
}

export default PageHeader;
