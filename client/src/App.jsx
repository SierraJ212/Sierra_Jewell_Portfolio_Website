
import { BrowserRouter as Router } from "react-router-dom";
import MainRouter from "./MainRouter.jsx";
import Footer from "./components/Footer.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";

function App() {
  return (
    <Router>
      <AuthProvider>
        <MainRouter />
        <Footer />
      </AuthProvider>
    </Router>
  );
}

export default App;
