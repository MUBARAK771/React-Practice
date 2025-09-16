import logo from "./logo.svg";
import "./App.css";
import Home from "./Home";
import About from "./About";
import Blog from "./components/Blog";
import Contact from "./Contact";
import Dash from "./dashboard/Dash";
import EmptyPage from "./EmptyPage";
import Product from "./dashboard/Product";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="*" element={<EmptyPage />} />
          <Route path="/" element={<Dash />} />
          <Route path="/product" element={<Product />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
