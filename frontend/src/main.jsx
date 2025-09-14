// import { AuthProvider } from "./context/AuthContext";
import ReactDOM from 'react-dom/client'; 
import { BrowserRouter } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import App from './App';
import Navbar from './components/Navbar';

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    {/* <AuthProvider> */}
      <App />
        <Navbar />
    {/* </AuthProvider> */}
  </BrowserRouter>
);
