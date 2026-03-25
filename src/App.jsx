import React from 'react';
import Navbar from './components/NavBar';
import Home from './Pages/Home';
import Footer from './components/footer';
import Courses from './Pages/Courses';
import SignUp from './Pages/SignUP';
import {Route, Routes} from 'react-router-dom';


const COURSES_DATA = [
  { title: "Web Development", category: "Development", price: "3,999", icon: "🌐", color: "bg-teal-600" },
  { title: "DSA Mastery", category: "Algorithms", price: "4,999", icon: "📊", color: "bg-indigo-600" },
  { title: "Cyber Security", category: "Security", price: "2,999", icon: "🛡️", color: "bg-slate-800" },
];

function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

    
     
      
        <Routes>
          <Route path='/Home' element={<Home />}/>
          <Route path='/courses' element={<Courses />}/>
          <Route path='/signup' element={<SignUp />}/>
        </Routes>
      

       
     

      {/* Footer */}
      <Footer />
  
    </div>
  );
}

export default App;