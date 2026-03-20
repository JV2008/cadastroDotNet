"use client";
import { useState } from "react";
import api from "@/app/src/services/api";
import { useRouter } from "next/navigation";
import Button from "@/app/components/button";

export default function Register() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmSenha, setConfirmSenha] = useState("");
  const router = useRouter();

  const handleRegister = async (e: any) => {
    e.preventDefault();
    if (senha !== confirmSenha) {
      alert("As senhas são diferentes ❌");
      return;
    }

    try {
      const response = await api.post("/api/auth/register", {
        nome,
        email,
        senha
      });

      console.log("SUCESSO:", response.data);
      alert("Usuário cadastrado com sucesso!");
      setNome("");
      setEmail("");
      setSenha("");
      setConfirmSenha("");

      router.push("/login"); // ✔️ redireciona após sucesso

    } catch (err: any) {
      console.log("ERRO COMPLETO:", err);
      console.log("STATUS:", err.response?.status);
      console.log("DADOS:", err.response?.data);

      alert(JSON.stringify(err.response?.data));
    }
  };

  // ✅ RETURN CORRETO AQUI (FORA DA FUNÇÃO)
  return (

    <div className="flex justify-center h-full bg-white p-4  text-black r-3 m-2 rounded-2xl w-2xl">

      <form onSubmit={handleRegister} className="flex flex-col justify-around">
        <h2 className="flex text-4xl justify-center  p-3">Cadastro</h2>

        <h3 className="flex justify-start">Nome : </h3>
        <input
          placeholder="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          className="text-black m-2 border-2 border-solid border-black bg-gray-200 p-2"


        />

        <h3>Email : </h3>
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="text-black m-2 border-2 border-solid border-black bg-gray-200 p-2"

        />

        <h3>Senha : </h3>
        <input
          placeholder="Senha"
          type="password"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          className="text-black m-2 border-2 border-solid border-black bg-gray-200 p-2"

        />

        <h3>Confirme sua senha : </h3>
        <input
          placeholder="Confirmar senha"
          type="password"
          value={confirmSenha}
          onChange={(e) => setConfirmSenha(e.target.value)}
          className="text-black m-2 border-2 border-solid border-black bg-gray-200 p-2"

        />

        <Button variant="primary">Cadastrar</Button>
      </form>
    </div>
  );
}


