import Footer from "./components/shared/Footer";
import Menu from "./components/shared/Menu"


function App() {
  return (
    <>
    <div className="min-h-screen bg-orange-200  text-zinc-100 flex flex-col">
      <Menu></Menu>
      <main className="grow container mx-auto border-amber-50">
        main
      </main>
      <Footer></Footer>
      </div>
    </>
  );
}

export default App;
