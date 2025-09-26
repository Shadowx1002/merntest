export default function SignupPage(){
    return(
        <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-center mb-6">Create Account</h2>
        <form className="flex flex-col gap-4">
          <input type="text" placeholder="Full Name" className="p-3 border rounded-lg" />
          <input type="email" placeholder="Email" className="p-3 border rounded-lg" />
          <input type="password" placeholder="Password" className="p-3 border rounded-lg" />
          <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded-lg">Sign Up</button>
        </form>
        <p className="mt-4 text-sm text-center">
          Already have an account? <a href="/login" className="text-indigo-600">Login</a>
        </p>
      </div>
    </div>

    )
}