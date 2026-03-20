
"use client";
import "tailwindcss";
import Button from "./components/button";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Aside from "./components/Aside";

export default function Home() {


  const router = useRouter();
  const [isLogged, setIsLogged] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
    } else {
      setIsLogged(true);
    }

  }, []);

  const goToDashboard = () => {
    router.push("/dashboard");
  };

  const goToLogin = () => {
    router.push("/login");
  };

  const goToRegister = () => {
    router.push("/register");
  };

  return (
    <>

      <Aside />
      <div className="flex h-screen w-full justify-center items-center flex-col bg-white ">
        <h1 className=" 
        flex justify-center items-center w-200  
        text-4xl md:text-6xl 
        font-bold bg-linear-to-r from-blue-500 to-purple-600 
        bg-clip-text text-transparent  mb-4 drop-shadow-lg 
        animate-pulse">
          Seja Bem vindo ao Sitema de Cadastro </h1>




        {isLogged ? (
          <div className="flex flex-col w-xs justify-center p-6 rounded-3xl bg-gray-900">
            <h3 className="text-green-600 font-semibold mb-6">Você já está logado ✅</h3>

            <div className="flex flex-col m-2 ">
              <Button onClick={goToDashboard} variant="primary">
                Ir para Dashboard
              </Button>
            </div>

            <div className="flex flex-col m-2">
              <Button onClick={goToLogin} variant="secondary">
                Faça seu Login
              </Button>
            </div>

            <div className="flex flex-col m-2">
              <Button onClick={goToRegister} variant="danger" >
                Faça seu Cadastro
              </Button>
            </div>


          </div>
        ) : (
          <>
            <h3>Bem-vindo 👋</h3>

            <div style={{ marginTop: "20px" }}>
              <button onClick={goToLogin} style={{ marginRight: "10px" }}>
                Login
              </button>

              <button onClick={goToRegister}>
                Criar Conta
              </button>
            </div>
          </>
        )}

      </div>

    </>
  );
}




