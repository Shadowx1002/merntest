import { Link,Routes, Route } from "react-router-dom";

export default function AdminPage() {
  return (
    <div className="w-full h-screen bg-red-900 flex ">
      <div className="w-[200px] h-full bg-blue-900 flex flex-col">
        
            
            
            <Link to="/admin/reviews"><button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 bg-black-">
              Reviews
            </button></Link>
            <Link to="/admin/Products"><button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
              Products
            </button></Link>
            <Link to="/admin/Users"><button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
              Users
            </button></Link>
      </div>
      <div className=" h-full w-[calc(100%-200px)] bg-amber-600">
       
        <div className="min-h-screen flex flex-col items-center justify-center bg-slate-100">
          <h1 className="text-3xl font-bold text-slate-800">Admin Dashboard</h1>
          <p className="mt-3 text-slate-600">
            Welcome, Admin! Here you can manage users, products, and settings.
          </p>

          <div className="mt-6 flex gap-4">



            <Routes path="/*" >
            <Route path="/reviews" element={<h1>reviews</h1>}></Route>
            <Route path="/Products" element={<h1>Products</h1>}></Route>
            <Route path="/Users" element={<h1>Users</h1>}></Route>


            
            </Routes>
         
          </div>
        </div>
      </div>
    </div>
  );
}
