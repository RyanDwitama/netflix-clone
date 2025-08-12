import Header from "./components/header";
import Main from "./components/main";
import Footer from "./components/footer";

const App = () => {
  return (
    <div className="min-h-screen bg-black">
      <div className="max-w-300 mx-auto min-h-650">
        <header className="mb-5">
          <Header />
        </header>

        <main>
          <Main />
        </main>

        <footer>
          <Footer />
        </footer>
      </div>
    </div>
  )
}

export default App;