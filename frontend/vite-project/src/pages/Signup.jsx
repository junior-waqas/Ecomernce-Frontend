import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Signup = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [agreed, setAgreed] = useState(false);

    const handleSignup = (e) => {
        e.preventDefault();
        if (!agreed) {
            alert("You must agree to the Terms and Conditions.");
            return;
        }
        // Implement your signup/registration logic here
        console.log('Signing up with:', { name, email, password });
    };

    return (
        <div className='flex items-center justify-center min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8'>
            <div className='max-w-md w-full space-y-8 bg-white p-10 rounded-lg shadow-lg'>
                
                {/* Header */}
                <div>
                    <h2 className='mt-6 text-center text-3xl font-extrabold text-gray-900'>
                        Create your account
                    </h2>
                </div>

                {/* Signup Form */}
                <form className='mt-8 space-y-6' onSubmit={handleSignup}>
                    
                    {/* Input Fields */}
                    <div className='rounded-md shadow-sm -space-y-px'>
                        <input
                            id='full-name'
                            name='name'
                            type='text'
                            autoComplete='name'
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className='appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-[#00A95F] focus:border-[#00A95F] focus:z-10 sm:text-sm'
                            placeholder='Full Name'
                        />
                        <input
                            id='email-address'
                            name='email'
                            type='email'
                            autoComplete='email'
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className='appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-[#00A95F] focus:border-[#00A95F] focus:z-10 sm:text-sm'
                            placeholder='Email address'
                        />
                        <input
                            id='password'
                            name='password'
                            type='password'
                            autoComplete='new-password'
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className='appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-[#00A95F] focus:border-[#00A95F] focus:z-10 sm:text-sm'
                            placeholder='Password'
                        />
                    </div>

                    {/* Terms and Conditions Checkbox */}
                    <div className='flex items-center'>
                        <input
                            id='terms-agreed'
                            name='terms-agreed'
                            type='checkbox'
                            checked={agreed}
                            onChange={(e) => setAgreed(e.target.checked)}
                            className='h-4 w-4 text-[#00A95F] focus:ring-[#00A95F] border-gray-300 rounded'
                        />
                        <label htmlFor='terms-agreed' className='ml-2 block text-sm text-gray-900'>
                            I agree to the 
                            <Link to='/terms' className='font-medium text-[#00A95F] hover:text-[#00894C] ml-1'>
                                Terms & Privacy
                            </Link>
                        </label>
                    </div>

                    {/* Submit Button */}
                    <div>
                        <button
                            type='submit'
                            className='group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-[#00A95F] hover:bg-[#00894C] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#00A95F]'
                        >
                            Create Account
                        </button>
                    </div>
                </form>

                {/* Login Link */}
                <div className='text-center text-sm text-gray-600'>
                    Already have an account? {' '}
                    <Link to='/login' className='font-medium text-[#00A95F] hover:text-[#00894C]'>
                        Sign in
                    </Link>
                </div>

            </div>
        </div>
    );
};

export default Signup;