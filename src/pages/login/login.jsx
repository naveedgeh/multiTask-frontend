import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../utils/AuthContext"; // Import your auth hook

function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        // Add your validation logic here
        login(); 
        navigate("/messages/1");
    };

    return (
        <div className="flex min-h-screen bg-gray-950 text-gray-200">
            {/* LEFT SIDE: Visual/Branding (Hidden on mobile) */}
            <div className="hidden lg:flex w-1/2 flex-col items-center justify-center p-12 bg-gray-900 border-r border-gray-800 relative overflow-hidden">
                {/* Decorative background glow */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/10 blur-[120px]" />
                
                <div className="relative z-10 text-center space-y-6 max-w-sm">
                    <h2 className="text-4xl font-black text-white tracking-tighter italic">CHARTY AI.</h2>
                    <p className="text-gray-400 text-lg leading-relaxed">
                        Connect with your team and leverage AI automation in one seamless workspace.
                    </p>
                    <div className="pt-4">
                        <img 
                            src="/src/assets/hero.png" 
                            alt="Login Visual" 
                            className="w-full h-auto rounded-3xl shadow-2xl border border-gray-800 transform hover:scale-[1.02] transition-transform duration-500" 
                        />
                    </div>
                </div>
            </div>

            {/* RIGHT SIDE: Login Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12">
                <div className="w-full max-w-md space-y-8">
                    {/* Header for mobile (only shows when left side is hidden) */}
                    <div className="lg:hidden text-center mb-8">
                        <h2 className="text-3xl font-bold text-white tracking-tight">Welcome Back!</h2>
                        <p className="text-gray-500 mt-2">Sign in to continue chatting</p>
                    </div>

                    <div className="space-y-2">
                        <h1 className="hidden lg:block text-3xl font-bold text-white tracking-tight">Login to Your Account</h1>
                        <p className="text-sm text-gray-500">Enter your credentials to access the dashboard</p>
                    </div>

                    <form className="space-y-5" onSubmit={handleSubmit}>
                        <div className="space-y-1.5">
                            <label htmlFor="email" className="block text-[11px] font-black uppercase tracking-widest text-gray-500 ml-1">Email Address</label>
                            <input 
                                type="email" 
                                id="email" 
                                required
                                className="w-full px-4 py-3.5 bg-gray-900 border border-gray-800 rounded-2xl text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all" 
                                placeholder="name@company.com" 
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label htmlFor="password" className="block text-[11px] font-black uppercase tracking-widest text-gray-500 ml-1">Password</label>
                            <input 
                                type="password" 
                                id="password" 
                                required
                                className="w-full px-4 py-3.5 bg-gray-900 border border-gray-800 rounded-2xl text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all" 
                                placeholder="••••••••" 
                            />
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <input type="checkbox" id="remember" className="h-4 w-4 rounded border-gray-800 bg-gray-900 text-indigo-600 focus:ring-indigo-500" />
                                <label htmlFor="remember" className="text-xs text-gray-400 font-medium cursor-pointer">Remember me</label>
                            </div>
                            <a href="#" className="text-xs font-bold text-indigo-400 hover:text-indigo-300 transition-colors">Forgot Password?</a>
                        </div>

                        <button 
                            type="submit" 
                            className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-500 shadow-lg shadow-indigo-600/20 active:scale-[0.98] transition-all duration-200"
                        >
                            Sign In
                        </button>
                    </form>

                    <div className="text-center pt-4">
                        <p className="text-sm text-gray-500">
                            Don't have an account? 
                            <a href="#" className="ml-2 font-bold text-indigo-400 hover:text-indigo-300 hover:underline transition-all">Create Account</a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;