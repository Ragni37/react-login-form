/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable no-unused-vars */
import React, { useState } from 'react';

export default function AuthForm() {

    const [isLogin, setIsLogin] = useState(true);
    return (
        <div className='container'>

            <div className='form-container'>
                <div className='form-toggle'>
                    <button className={isLogin ? 'active' : ""} onClick={() => setIsLogin(true)}>Login</button>
                    <button className={!isLogin ? 'active' : ""} onClick={() => setIsLogin(false)}>SignUp</button>
                </div>
                {isLogin ? (
                    <div className='form'>
                        <h2>Login Form</h2>
                        <input type="email" placeholder='Username' />
                        <input type="password" placeholder='Password' />
                        <a href='#'>Forgot Password?</a>
                        <button>Login</button>
                        <p className='message'>Don't have an account?
                            <a href='#' onClick={() => setIsLogin(false)}>SignUp</a></p>
                    </div>
                ) : (
                    <div className='form'>
                        <h2>Sign Up Form</h2>
                        <input type="text" placeholder='Username' />
                        <input type="email" placeholder='Email' />
                        <input type="password" placeholder='Password' />
                        <button>SignUp</button>
                        <p className='message'>Already have an account?
                            <a href='#' onClick={() => setIsLogin(true)}>Login</a></p>  

                    </div>
                )}
            </div>
        </div>

    );
}
