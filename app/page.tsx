"use client";

import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    window.location.replace("/fullstack-task/dashboard/");
  }, []);

  return <p>Loading dashboard...</p>;
}