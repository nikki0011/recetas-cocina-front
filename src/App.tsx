import Footer from "./components/shared/Footer";
import Menu from "./components/shared/Menu";
import Inicio from "./components/pages/Inicio";
import Login from "./components/pages/Login";
import Error404 from "./components/pages/Error404";
import Administrador from "./components/pages/Administrador";
import FormularioReceta from "./components/pages/FormularioReceta";
import DetalleReceta from "./components/pages/DetalleReceta";
import { BrowserRouter, Routes, Route } from "react-router";
import ProtectorRutas from "./components/routes/ProtectorRutas";
import { useEffect, useState } from "react";
import { AppContext } from "./context/AppContext";

function App() {
  const usuarioSessionStorage = JSON.parse(
    sessionStorage.getItem("usuarioKey") || "false",
  );
  const [usuarioLogueado, setUsuarioLogueado] = useState<boolean>(
    usuarioSessionStorage,
  );

  useEffect(() => {
    sessionStorage.setItem("usuarioKey", JSON.stringify(usuarioLogueado));
  }, [usuarioLogueado]);

  return (
    <AppContext.Provider
      value={{
        usuarioLogueado,
        setUsuarioLogueado,
      }}
    >
      <BrowserRouter>
        <div className="min-h-screen bg-orange-100  text-zinc-100 flex flex-col">
          <Menu />
          <main className="container mx-auto grow">
            <Routes>
              <Route path="/" element={<Inicio></Inicio>} />
              <Route path="/login" element={<Login></Login>} />
              <Route path="/receta/:id" element={<DetalleReceta />} />
              <Route path="/administrador" element={<ProtectorRutas />}>
                <Route index element={<Administrador />} />
                <Route
                  path="crear"
                  element={
                    <FormularioReceta
                      titulo={"Crear Receta"}
                    ></FormularioReceta>
                  }
                />
                <Route
                  path="editar/:id"
                  element={
                    <FormularioReceta
                      titulo={"Editar Receta"}
                    ></FormularioReceta>
                  }
                />
              </Route>
              <Route path="*" element={<Error404></Error404>} />
            </Routes>
          </main>

          <Footer></Footer>
        </div>
      </BrowserRouter>
    </AppContext.Provider>
  );
}

export default App;
