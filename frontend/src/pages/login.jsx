import axios from "axios";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPass] = useState("");

  async function setDetails() {
    try {
      const respons = await axios.post("http://localhost:3001/users/login", {
        email: email,
        password: password,
      });
      toast.success("Success");
      console.log(respons.data);
    } catch (e) {
      console.log(e.response.data.message);
      console.log(email);
      console.log(password);
    }
  }

  return (
    <div className="w-full h-screen flex  justify-evenly items-center bg-center bg-cover bg-[url('login1.jpg')]">
      <div className="w-full max-w-md mx-auto rounded-2xl shadow-2xl p-8 backdrop-blur-md bg-white/10 border border-white/20">
  
  
  <input
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    type="email"
    placeholder="Email"
    className="w-full mb-4 p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/80 placeholder-gray-500"
  />
  
  <input
    value={password}
    onChange={(e) => setPass(e.target.value)}
    type="password"
    placeholder="Password"
    className="w-full mb-6 p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/80 placeholder-gray-500"
  />
  
  <button
    onClick={setDetails}
    className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-semibold shadow-lg hover:scale-105 transition-transform duration-200"
  >
    Login
  </button>

  <p className="text-center text-sm text-gray-500 mt-4">
    Don’t have an account? <a href="#" className="text-blue-400 hover:underline">Sign up</a>
  </p>
</div>


      <div className="w-[50%] f-full max-w-md rounded-2xl shadow-lg p-8 backdrop-blur-md"></div>
    </div>
  );
}
