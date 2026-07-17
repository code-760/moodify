import React, { useEffect, useState } from 'react';
import '../Style/auth.scss'; // Or './Login.scss' if you are using Sass
import Groupinput from '../Components/Groupinput';
import { Link } from 'react-router';
import { useAuth } from '../Hook/userAuth';
import { useNavigate } from 'react-router';
import loader from '../Components/Loader';
import Loader from '../Components/Loader';

const Login = () => {
  // State management for form inputs
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  // State management for validation errors
  const [errors, setErrors] = useState({});

  const context = useAuth();

  const { hendllogin, loading, setloading } = context;

  // Client-side form validation logic
  const validateForm = () => {
    const newErrors = {};

    if (!username) {
      newErrors.username = 'Username is required';
    }
    // if (!email) {
    //   newErrors.email = 'Email is required';
    // }
    if (!password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    console.log('Logging in with:', { username, password, rememberMe });

    hendllogin(username, password);

    navigate('/Faceexpression');
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h2>Welcome Back</h2>
          <p>Please enter your details to sign in</p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          {/* Email Field */}
          <div className="form-group">
            <Groupinput
              label="username"
              id="usename"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter you name"
              className={errors.username ? 'input-error' : ''}
            />
            {errors.username && <span className="error-text">{errors.username}</span>}
          </div>
          {/* Password Field */}
          <div className="form-group">
            <div className="password-wrapper">
              <Groupinput
                label="password"
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="......."
                className={errors.password ? 'input-error' : ''}
              ></Groupinput>
              <button type="button" className="toggle-btn" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            {errors.password && <span className="error-text">{errors.password}</span>}
          </div>
          {/* Remember Me & Forgot Password */}
          <div className="form-options">
            <label className="remember-me">
              <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} />
              Remember me
            </label>
            <Link to={'/registration'} className="forgot-password">
              sing up
            </Link>
          </div>
          {/* Submit Button */}

          <button type="submit" className="submit-btn">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
