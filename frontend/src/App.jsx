import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CarProvider } from "./context/CarContext";
import Home from "./pages/Home";
import Results from "./pages/Results";

function App() {
  return (
    <CarProvider>
      <BrowserRouter>
        <div className="app">
          <header className="app-header">
            <h1> Smart Car Advisor</h1>
          </header>
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/results" element={<Results />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </CarProvider>
  );
}

export default App;
