import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function AuthCallBack() {
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");

    console.log("params:", params);
    console.log("Received token:", token);

    if (token) {
      // ✅ Save token in localStorage
      localStorage.setItem("authToken", token);

      // ✅ Clean URL so token isn’t visible in address bar
      window.history.replaceState({}, document.title, "/auth/callback");

      // ✅ Navigate to home
      navigate("/home");
    } else {
      // ✅ If no token in URL, check if already saved
      const savedToken = localStorage.getItem("authToken");
      if (savedToken) {
        navigate("/home");
      } else {
        navigate("/login");
      }
    }
  }, [navigate]);

  return <p>Logging you in...</p>;
}

export default AuthCallBack;
