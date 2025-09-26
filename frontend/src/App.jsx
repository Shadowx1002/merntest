import { useState } from "react";
import "./App.css";
import SignupPage from "./pages/singup";
import HomePage from "./pages/home";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/login";
import Header from "./components/Header";
import NotFoundPage from "./pages/noFounfPage";
import AdminPage from "./pages/adminPage";
import TestPage from "./pages/testPage";
import { Toaster } from "react-hot-toast";


function App() {
  return (
    
    <BrowserRouter>
      <div >
        <Toaster position='top-right'/>
        
        <Header/>
        <Routes path="/*">
          <Route path="/" element={<HomePage/>}/>
          <Route path="/login" element={<LoginPage/>}/>
          <Route path="/singup" element={<SignupPage/>}/>
          <Route path="/*" element={<NotFoundPage/>}/>
          <Route path="/admin/*" element={<AdminPage/>}/>
          <Route path="/testpage" element={<TestPage/>}></Route>
        </Routes>

        




      </div>
    </BrowserRouter>
  )
}

export default App;
