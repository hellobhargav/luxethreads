import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './App.css';
import Header from './Components/Header';
import Footer from './Components/Footer';
import Routing from './Components/Routing';
import { createContext, useState } from 'react';

export const loginStatus = createContext()

function App() {
  const [login, setLogin] = useState(false)
  return (
    <>
      <loginStatus.Provider value={[login, setLogin]}>
        <Header />
        <Routing />
        <Footer />
      </loginStatus.Provider>
    </>
  );
}

export default App;
