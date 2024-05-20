import './App.css';
import Header from './component/Header'
import LoginPage from './Page/LoginPage';
import HomePage from './Page/HomePage';
import SignUpPage from './Page/SignUpPage';
import PanierPage from './Page/PanierPage';
import ProduitPage from './Page/ProduitPage';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Success from './component/Success';
import Commande from './component/Commande';
import 'bootstrap/dist/css/bootstrap.min.css';


function App() {
  return (
    <>
      <Header />
      <div>
        <Router>
          <Routes>
            <Route path="/" element={<LoginPage />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/signup" element={<SignUpPage />} />
            <Route path="/panier" element={<PanierPage />} />
            <Route path="/produit/:id" Component={ProduitPage} />
            <Route path="/success" element={<Success />} />
            <Route path="/command" element={<Commande />} />
          </Routes>
        </Router>
      </div>
    </>
  );
}

export default App;
