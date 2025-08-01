import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from '../config/axios';
import { UserContext } from '../context/user.context';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { setUser } = useContext(UserContext);
  const navigate = useNavigate();

  function submitHandler(e) {
    e.preventDefault();
    axios.post('/users/login', { email, password })
      .then((res) => {
        localStorage.setItem('token', res.data.token);
        setUser(res.data.user);
        navigate('/');
      }).catch((err) => {
        console.log(err.response.data);
      });
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#141414]">
      <div className="bg-[#1f1f1f] p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-3xl font-bold text-white mb-6">Login</h2>
        <form onSubmit={submitHandler}>
          <div className="mb-4">
            <label className="block text-gray-400 mb-2">Email</label>
            <input onChange={(e) => setEmail(e.target.value)} type="email" className="w-full p-3 rounded bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-[#e50914]" placeholder="Enter your email" />
          </div>
          <div className="mb-6">
            <label className="block text-gray-400 mb-2">Password</label>
            <input onChange={(e) => setPassword(e.target.value)} type="password" className="w-full p-3 rounded bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-[#e50914]" placeholder="Enter your password" />
          </div>
          <button type="submit" className="w-full p-3 rounded bg-[#e50914] hover:bg-red-700 text-white">Login</button>
        </form>
        <p className="text-gray-400 mt-4">
          Don't have an account? <Link to="/register" className="text-[#e50914] hover:underline">Create one</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
