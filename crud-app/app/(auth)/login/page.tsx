"use client";

import { useState } from "react";
import api from "@/app/src/services/api";
import { useRouter } from "next/navigation";
import Button from "@/app/components/button";
import Link from "next/link";

export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const router = useRouter();

  const handleLogin = async (e: any) => {
    e.preventDefault();

    try {
      const res = await api.post("/api/auth/login", {
        email,
        senha,
      });

      localStorage.setItem("token", res.data.token);

      router.push("/dashboard");
    } catch {
      alert("Login inválido");
    }
  };

  return (
    <div className="flex justify-center w-xl h-96 bg-white p-4  text-black r-3 m-2 rounded-2xl ">

      <form onSubmit={handleLogin} className="flex flex-col justify-around">
        <h2 className="flex text-4xl justify-center m-7 p-3">Login</h2>


        <input
          placeholder="example@gmail.com"
          onChange={(e) => setEmail(e.target.value)}
          className="text-black m-2 border-2 border-solid border-black bg-gray-200 p-2"
        />

        <input
          placeholder="digite sua senha"
          type="password"
          onChange={(e) => setSenha(e.target.value)}
          className="text-black m-2 border-2 border-solid border-black bg-gray-200 p-2"
        />
        <Button variant="primary" >Entrar</Button>

          <Link href="/register">
            <Button variant="success" className="w-64" >Cadastre-se</Button>
          </Link>



      </form>
    </div>
  );
}