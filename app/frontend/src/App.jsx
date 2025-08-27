import { Routes, Route, Link, BrowserRouter } from "react-router-dom";
import TutorialsList from "./pages/TutorialsList";
import AddTutorials from "./pages/AddTutorial";
import Tutorial from "./pages/Tutorial";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div>
        {/* THE NAVBAR IS HERE*/}
        <nav className="bg-blue-600 p-4 text-white">
          <div className="flex space-x-4">
            <Link to="/tutorials" className="hover:text-gray-300 font-bold">
              Tutorials
            </Link>
            <Link to="/add" className="hover:text-gray-300 font-bold">
              Add
            </Link>
          </div>
        </nav>
        {/* ROUTES */}
        <div className="container mx-auto mt-8 px-4">
          <Routes>
            <Route path="/" element = {<TutorialsList/>}/>
            <Route path="/tutorials" element = {<TutorialsList/>}/>
            <Route path="/add" element = {<AddTutorials/>}/>
            <Route path="/tutorials/:id" element = {<Tutorial/>}/>
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
