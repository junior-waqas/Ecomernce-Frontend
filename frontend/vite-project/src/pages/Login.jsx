import React, { useState } from 'react';
import { Link } from 'react-router-dom';
// Optional: Import your logo for better branding
// import { assets } from '../assets/assets'; 

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        // Implement your login logic here (API call, context update, etc.)
        console.log('Logging in with:', { email, password });
    };

    return (
        <div className='flex items-center justify-center min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8'>
            <div className='max-w-md w-full space-y-8 bg-white p-10 rounded-lg shadow-lg'>
                
                {/* Header */}
                <div>
                    {/* Optional: Add your logo here */}
                    {/* <img className='mx-auto h-12 w-auto' src={assets.logo} alt="Your Grocery Store" /> */}
                    <h2 className='mt-6 text-center text-3xl font-extrabold text-gray-900'>
                        Sign in to your account
                    </h2>
                </div>

                {/* Login Form */}
                <form className='mt-8 space-y-6' onSubmit={handleLogin}>
                    
                    {/* Input Fields */}
                    <div className='rounded-md shadow-sm -space-y-px'>
                        <div>
                            <label htmlFor='email-address' className='sr-only'>Email address</label>
                            <input
                                id='email-address'
                                name='email'
                                type='email'
                                autoComplete='email'
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className='appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-[#00A95F] focus:border-[#00A95F] focus:z-10 sm:text-sm'
                                placeholder='Email address'
                            />
                        </div>
                        <div>
                            <label htmlFor='password' className='sr-only'>Password</label>
                            <input
                                id='password'
                                name='password'
                                type='password'
                                autoComplete='current-password'
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className='appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-[#00A95F] focus:border-[#00A95F] focus:z-10 sm:text-sm'
                                placeholder='Password'
                            />
                        </div>
                    </div>

                    {/* Forgot Password and Remember Me */}
                    <div className='flex items-center justify-between'>
                        <div className='flex items-center'>
                            <input
                                id='remember-me'
                                name='remember-me'
                                type='checkbox'
                                className='h-4 w-4 text-[#00A95F] focus:ring-[#00A95F] border-gray-300 rounded'
                            />
                            <label htmlFor='remember-me' className='ml-2 block text-sm text-gray-900'>
                                Remember me
                            </label>
                        </div>

                        <div className='text-sm'>
                            <Link to='/forgot-password' className='font-medium text-[#00A95F] hover:text-[#00894C]'>
                                Forgot your password?
                            </Link>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <div>
                        <button
                            type='submit'
                            className='group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-[#00A95F] hover:bg-[#00894C] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#00A95F]'
                        >
                            Sign in
                        </button>
                    </div>
                </form>

                {/* Sign Up Link */}
                <div className='text-center text-sm text-gray-600'>
                    Not a member? {' '}
                    <Link to='/signup' className='font-medium text-[#00A95F] hover:text-[#00894C]'>
                        Create an account
                    </Link>
                </div>

            </div>
        </div>
    );
};

export default Login;