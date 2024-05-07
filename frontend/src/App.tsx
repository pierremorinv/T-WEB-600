import './App.css';
import Header from './component/Header'
import LoginPage from './Page/LoginPage';
import HomePage from './Page/HomePage';
import SignUpPage from './Page/SignUpPage';
import PanierPage from './Page/PanierPage';
import ProduitPage from './Page/ProduitPage';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';


function App() {
  return (
    <>
      <Header />
      <div>
        <Router>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignUpPage />} />
            <Route path="/panier" element={<PanierPage />} />
            <Route path="/produit/:id" Component={ProduitPage} />
          </Routes>
        </Router>
      </div>
    </>
  );
}

export default App;
