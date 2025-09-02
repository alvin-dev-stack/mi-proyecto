import { useState } from "react";
import LoginForm from "./components/LoginForm";
import RegisterForm from "./components/RegisterForm";

export default function App() {
  const [view, setView] = useState(null);

  return (
    <div style={{ fontFamily: "Arial, sans-serif", textAlign: "center", marginTop: "50px" }}>
      <h1>Bienvenido</h1>

      {/* Botones principales */}
      <div style={{ marginBottom: "20px" }}>
        <button onClick={() => setView("login")} style={{ marginRight: "10px" }}>
          Iniciar sesión
        </button>
        <button onClick={() => setView("register")}>
          Crear usuario
        </button>
      </div>

      {/* Mostrar componente según lo elegido */}
      {view === "login" && <LoginForm />}
      {view === "register" && <RegisterForm />}
    </div>
  );
}
