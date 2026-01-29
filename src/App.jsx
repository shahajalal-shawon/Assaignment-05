import "./App.css";
import Contact from "./Components/Contact/Contact";

function App() {
  return (
    <>
      <div className=" flex items-center justify-center">
        <div className="text-center mt-12 border w-[600px] p-4 rounded-md">
          <h1 className="text-5xl font-bold text-red-400 mb-6">Contact App</h1>
          <Contact />
        </div>
      </div>
    </>
  );
}

export default App;
