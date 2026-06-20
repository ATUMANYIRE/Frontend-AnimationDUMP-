import About from "./Components/About"
import Header from "./Components/Header"
import Main from "./Components/Main"


const App = () => {
  return (
    <>
    <div className="w-full min-h-screen bg-[#a0a8b0]">
      <Header />
      <Main/>

    </div>
    <About />

      
    </>
  )
}

export default App