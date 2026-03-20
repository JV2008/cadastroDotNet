"use client";

import { useEffect, useState } from "react";
import api from "@/app/src/services/api";
import Button from "@/app/components/button";
import Aside from "@/app/components/Aside";

interface User {
  id: number;
  nome: string;
  email: string;
  senha: string;
}

export default function Dashboard() {
  const [users, setUsers] = useState<User[]>([]);
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  // GET
  const loadUsers = async () => {
    const res = await api.get("/api/user");
    setUsers(res.data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  // CREATE
  const createUser = async () => {
    await api.post("/api/user", {
      nome,
      email,
      senha,
    });

    setNome("");
    setEmail("");
    setSenha("");

    loadUsers();
  };

  // DELETE
  const deleteUser = async (id: number) => {
    await api.delete(`/api/user/${id}`);
    loadUsers();
  };

  // UPDATE
  const updateUser = async (id: number) => {
    await api.put(`/api/user/${id}`, {
      nome: nome,
      email: email,
    });

    loadUsers();
  };

  return (
    <div className="flex min-h-screen">
      <Aside/>
      <div className="flex-1 flex flex-col">

        <h1 className="flex justify-center text-7xl m-2  p-3 bg-white rounded-2xl shadow-2xl shadow-blue-600 mb-10 text-black">DASHBOARD</h1>
        <div className="flex justify-center flex-col w-4xl bg-blue-950 rounded-2xl p-3 mb-4">


          <div className="flex justify-between flex-col bg-white p-4  text-black r-3 m-2 rounded-2xl ">

            <input placeholder="Nome" value={nome} onChange={(e) => setNome(e.target.value)} className="text-black m-2 border-2 border-solid border-black bg-gray-200 p-2" />
            <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className=" text-black m-2 border-2 border-solid border-black bg-gray-200 p-2" />
            <input placeholder="Senha" type="password" value={senha} onChange={(e) => setSenha(e.target.value)} className=" text-black m-2 border-2 border-solid border-black bg-gray-200 p-2" />
          </div>

          <div className="flex justify-center m-2">

            <Button onClick={createUser} variant="secondary" className="flex w-60 justify-center">Criar</Button>
          </div>
        </div>

        <div className="flex justify-center flex-col w-4xl bg-blue-950 rounded-2xl p-3">

          <h1 className="flex justify-center text-5xl m-2  p-3 bg-black rounded-3xl ">LISTA DE USUÁRIOS</h1>

          <div className="flex flex-row justify-between bg-white p-2 m-2 text-black">

            <ul className=" w-full">
              {users.map((u) => (

                <li key={u.id}
                  className="flex justify-between w-full items-center border-b py-2"
                >
                  {u.nome} - {u.email}
                  <div className="flex gap-2">

                    <Button onClick={() => updateUser(u.id)} variant="primary" className="flex justify-end">Editar</Button>
                    <Button onClick={() => deleteUser(u.id)} variant="danger" className="flex justify-end">Excluir</Button>
                  </div>

                </li>

              ))}
            </ul>
          </div>

        </div>
      </div>
    </div>

  );
}