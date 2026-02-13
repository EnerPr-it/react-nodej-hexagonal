import { useAuth } from "./context/AuthContext";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Register from "./pages/Register";

function App() {
  const { user, loading } = useAuth();

  if (loading) return <p>Cargando...</p>;

  return user ? <Home /> :
  <div>
      <Login /><Register />;
  </div>
  
}

export default App;
