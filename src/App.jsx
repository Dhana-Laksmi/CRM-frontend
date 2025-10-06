// App.jsx
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import CustomerForm from "./components/CustomerForm";
import CustomerDetails from "./components/CustomerDetails";
import { Home } from "./pages/Home";
import Navbar from "./pages/Navbar";
import LoginPage from "./pages/LoginPage";
import AuthCallback from "./components/AuthCallBack";

function App() {
  return (
    <BrowserRouter>
      {/* Navbar */}
      <Navbar />

      {/* Routes */}
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/auth/callback" element={<AuthCallback />} />
        {/* OAuth callback */}
        <Route path="/home" element={<Home />} />
        <Route path="/customers" element={<CustomerForm />} />
        <Route path="/about" element={<CustomerDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
