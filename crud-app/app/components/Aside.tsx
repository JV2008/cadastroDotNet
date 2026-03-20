"use client";

import { useState } from "react";
import Link from "next/link";

export default function Aside() {
  const [open, setOpen] = useState(false);

  return (
    <aside
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      className={`
        h-screen bg-gray-900 text-white
        transition-all duration-300 top-0 left-0 fixed
        ${open ? "w-64" : "w-16"}
      `}
    >
        <h1 className="text-3xl m-2">🚀</h1>

      {open && (
          <nav className="flex flex-col gap-3 p-2">
            <h1 className="p-4">🚀 SISTEMA CADASTRO</h1>
          <Link href="/" className="bg-gray-600/30 hover:bg-gray-600">Home</Link>
          <Link href="/login" className="bg-blue-600/10  hover:bg-blue-600">Login</Link>
          <Link href="/register" className="bg-green-700/20 hover:bg-green-700">Registro</Link>
        </nav>
      )}

      

    </aside>
  );
}