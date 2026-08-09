import Footer from "./components/shared/Footer";
import Menu from "./components/shared/Menu"
import Inicio from "./components/pages/Inicio"

function App() {
  return (
    <>
    <div className="min-h-screen bg-orange-200  text-zinc-100 flex flex-col">
      <Menu />
      <main className="container mx-auto grow">
        <Inicio/>
      </main>
      
      <Footer></Footer>
      </div>
    </>
  );
}

export default App;
