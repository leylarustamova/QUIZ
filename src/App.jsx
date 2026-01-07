import React from 'react';
import './App.css';
import Header from './components/layout/Header';
import MyRouter from './routes/MyRouter';
import Footer from './components/layout/Footer';
import LoginPage from './pages/LoginPage';
function App() {
  return (
   <React.Fragment>

    <Header/>

    <MyRouter/>

<Footer/>
  
   </React.Fragment>
  );
}

export default App;

