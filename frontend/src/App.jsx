import Home from "./pages/Home.jsx";
import Auth from "./pages/Auth.jsx";
import DashBoard from "./pages/Dashboard.jsx";
import Header from "./components/layout/Header.jsx";
import { Routes, Route } from "react-router-dom";
function App() {
  return (
    <div className="min-h-screen  flex flex-col gap-4 items-center justify-start px-4">
      <Header/>
      <main className="flex items-center justify-center w-full">

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auth/:typeAuth" element={<Auth />} />
        <Route path="/dashboard" element={<DashBoard />} />
      </Routes>
      </main>
    </div>
  );
}

export default App;
