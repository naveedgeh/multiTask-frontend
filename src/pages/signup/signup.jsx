import React from "react";

function Signup() {
    return (
        <>
        <div className="flex items-center justify-center h-screen bg-gray-100 gap-4">
        <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-center">Join Us!</h2>
            <p className="text-center text-gray-600">Create your account to get started</p>
            <img src="/src/assets/hero.png" alt="Signup Image" className="w-full h-auto rounded-md" />
        </div>
       
        <div className="flex items-center justify-center  h-screen">
            <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md">
                <h2 className="text-2xl font-bold text-center">Create Your Account</h2>
                <form className="space-y-4">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                        <input type="text" id="name" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-200" placeholder="Enter your name" />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                        <input type="email" id="email" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-200" placeholder="Enter your email" />
                    </div>
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
                        <input type="password" id="password" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus  :ring-blue-200" placeholder="Create a password" />
                    </div>
                    <button type="submit" className="w-full py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring focus:ring-blue-200">Sign Up</button>
                </form>
                <div className="text-center">
                    <p className="text-sm text-gray-600">Already have an account? <a href="#" className="text-blue-600 hover:underline">Login</a></p>
                </div>
            </div>
        </div>
         </div>
        </>
    );
}

export default Signup;